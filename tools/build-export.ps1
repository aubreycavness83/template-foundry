# ================================
#   BUILD EXPORT DATA
#   Run after any change to styles.css, script.js or section markup:
#   powershell -ExecutionPolicy Bypass -File template-foundry/tools/build-export.ps1
#   Add -Check to only report whether export-data.js is up to date.
# ================================

param([switch]$Check)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$cssPath = Join-Path $root "styles.css"
$jsPath = Join-Path $root "script.js"
$htmlPath = Join-Path $root "index.html"
$outPath = Join-Path $root "export-data.js"
$utf8 = New-Object System.Text.UTF8Encoding($false)

$css = [IO.File]::ReadAllText($cssPath, $utf8) -replace "`r`n", "`n"
$html = [IO.File]::ReadAllText($htmlPath, $utf8) -replace "`r`n", "`n"

# ================================
#   STAMP
# ================================

$stampPattern = "(?m)^[ \t]*--export-stamp:[^\n]*\n"
$unstamped = [regex]::Replace($css, $stampPattern, "")
$sha = [Security.Cryptography.SHA256]::Create()
$hashBytes = $sha.ComputeHash($utf8.GetBytes($unstamped + $html))
$stamp = "s" + (($hashBytes[0..5] | ForEach-Object { $_.ToString("x2") }) -join "")
$script = [IO.File]::ReadAllText($jsPath, $utf8) -replace "`r`n", "`n"
$versionBytes = $sha.ComputeHash($utf8.GetBytes($unstamped + $html + $script))
$version = "v" + (($versionBytes[0..5] | ForEach-Object { $_.ToString("x2") }) -join "")

if ($Check) {
  $cssStamp = [regex]::Match($css, "--export-stamp:\s*(\w+);").Groups[1].Value
  $dataStamp = ""
  if (Test-Path $outPath) {
    $dataText = [IO.File]::ReadAllText($outPath, $utf8)
    $dataStamp = [regex]::Match($dataText, '"stamp":"(\w+)"').Groups[1].Value
    $dataVersion = [regex]::Match($dataText, '"version":"(\w+)"').Groups[1].Value
  }
  if ($cssStamp -eq $stamp -and $dataStamp -eq $stamp -and $dataVersion -eq $version) {
    Write-Output "Up to date: $stamp"
    exit 0
  }
  Write-Output "Out of date. Current $stamp $version, styles.css '$cssStamp', export-data.js '$dataStamp' '$dataVersion'. Run without -Check."
  exit 1
}

$stampLine = "  --export-stamp: $stamp;`n"
if ($css -match "--export-stamp:") {
  $stampedCss = [regex]::Replace($css, $stampPattern, $stampLine)
} elseif ($css -match "(?m)^:root \{\n") {
  $stampedCss = [regex]::Replace($css, "(?m)^:root \{\n", ":root {`n$stampLine", 1)
} else {
  throw "No ':root {' line in styles.css to hold the export stamp"
}
$cssChanged = $stampedCss -ne $css
$css = $unstamped

# ================================
#   CSS BLOCKS
# ================================

$bannerRegex = [regex]"/\* =+\n\s+(.+?)\n\s+=+ \*/\n"
$banners = $bannerRegex.Matches($css)
$base = New-Object System.Text.StringBuilder
$blocks = [ordered]@{}

for ($i = 0; $i -lt $banners.Count; $i++) {
  $m = $banners[$i]
  $title = $m.Groups[1].Value.Trim()
  $start = $m.Index + $m.Length
  $end = if ($i + 1 -lt $banners.Count) { $banners[$i + 1].Index } else { $css.Length }
  $body = $css.Substring($start, $end - $start).Trim("`n")

  if ($title -like "BASE.*") {
    [void]$base.Append($m.Value).Append($body).Append("`n`n")
  } elseif ($title -notlike "CATALOG CHROME*") {
    $numbered = $title -match "^\d+\.\s+"
    $name = $title -replace "^\d+\.\s+", ""
    $blocks[$name] = [ordered]@{ numbered = $numbered; css = $body }
  }
}

# ================================
#   SECTION DEPENDENCIES
# ================================

$classRegex = [regex]"\.(-?[_a-zA-Z][\w-]*)"
$preludeRegex = [regex]"(?<=^|[{}])([^{}]+)\{"

function Get-LeadingClasses([string]$text) {
  $set = @{}
  foreach ($p in $preludeRegex.Matches($text)) {
    $prelude = $p.Groups[1].Value.Trim()
    if ($prelude.StartsWith("@")) { continue }
    foreach ($selector in ($prelude -split ",")) {
      $first = $classRegex.Match($selector.Trim())
      if ($first.Success -and $selector.Trim().StartsWith(".")) { $set[$first.Groups[1].Value] = $true }
    }
  }
  return $set
}

$warnings = @()
$toolSelectors = [regex]::Matches($base.ToString(), "\.(builder|catalog|layout-|export|theme-)[\w-]*") |
  ForEach-Object { $_.Value } | Sort-Object -Unique
foreach ($s in $toolSelectors) { $warnings += "Tool selector $s is in a BASE block and will be exported. Move it to CATALOG CHROME." }

$baseClasses = @{}
foreach ($c in $classRegex.Matches($base.ToString())) { $baseClasses[$c.Groups[1].Value] = $true }

$owned = @{}
foreach ($name in $blocks.Keys) { $owned[$name] = Get-LeadingClasses $blocks[$name].css }

function Resolve-Block([string]$label) {
  $words = $label.ToUpper() -split " "
  for ($n = $words.Count; $n -gt 0; $n--) {
    $candidate = ($words[0..($n - 1)] -join " ").TrimEnd(":")
    if ($blocks.Contains($candidate)) { return $candidate }
  }
  throw "No CSS block for section label '$label'"
}

$sections = [ordered]@{}
$chunks = [regex]::Split($html, '(?=<div class="catalog-item" id=")|(?=<section class="catalog-panel")')
$items = $chunks | Where-Object { $_.StartsWith('<div class="catalog-item"') }

foreach ($item in $items) {
  $code = [regex]::Match($item, 'data-code="(\w+)"').Groups[1].Value
  $label = [regex]::Match($item, "<!-- (?:\d+\.\s+)?(.+?) -->").Groups[1].Value
  $own = Resolve-Block $label
  $deps = @()

  $used = @{}
  foreach ($attr in [regex]::Matches($item, 'class="([^"]+)"')) {
    foreach ($c in ($attr.Groups[1].Value -split "\s+")) {
      if ($c -and $c -notlike "catalog-item*") { $used[$c] = $true }
    }
  }

  foreach ($c in $used.Keys) {
    if ($baseClasses.ContainsKey($c) -or $owned[$own].ContainsKey($c)) { continue }
    foreach ($h in @($blocks.Keys | Where-Object { $owned[$_].ContainsKey($c) })) {
      if ($deps -notcontains $h) { $deps += $h }
      if ($blocks[$h].numbered) { $warnings += "$code borrows .$c from numbered block '$h'. Move it to a shared block." }
    }
  }
  $sections[$code] = @($deps | Sort-Object { [array]::IndexOf(@($blocks.Keys), $_) }) + $own
}

# ================================
#   WRITE
# ================================

$data = [ordered]@{
  stamp = $stamp
  version = $version
  base = $base.ToString().TrimEnd("`n") + "`n"
  blocks = $blocks
  sections = $sections
}
$json = $data | ConvertTo-Json -Depth 6 -Compress
$js = "(function () {`n  `"use strict`";`n`n  window.SECTION_FINDER_EXPORT = $json;`n})();`n"
if ($cssChanged) { [IO.File]::WriteAllText($cssPath, $stampedCss, $utf8) }
[IO.File]::WriteAllText($outPath, $js, $utf8)

Write-Output "Stamp: $stamp, version: $version"
Write-Output "Blocks: $($blocks.Count), sections: $($sections.Count)"
foreach ($code in $sections.Keys) {
  if ($sections[$code].Count -gt 1) { Write-Output "$code -> $($sections[$code] -join ' | ')" }
}
$warnings | ForEach-Object { Write-Output "WARN $_" }
