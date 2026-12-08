# ================================
#   BUILD LOCAL IMAGE LIST
#   Lists the photos in template-foundry/images/ and writes local-images.js
#   so they show up in the Images tab. Subfolders become their own folders.
#   powershell -ExecutionPolicy Bypass -File template-foundry/tools/build-local-images.ps1
# ================================

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$imagesDir = Join-Path $root "images"
$outPath = Join-Path $root "local-images.js"
$utf8 = New-Object System.Text.UTF8Encoding($false)
$extensions = @(".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif")

if (-not (Test-Path $imagesDir)) {
  New-Item -ItemType Directory -Path $imagesDir | Out-Null
}

# ================================
#   SCAN
# ================================

$files = @(Get-ChildItem -Path $imagesDir -File -Recurse | Where-Object {
  $extensions -contains $_.Extension.ToLower()
})

$folders = @()
foreach ($group in ($files | Group-Object { $_.DirectoryName })) {
  $relative = $group.Name.Substring($root.Length).TrimStart("\").Replace("\", "/")
  $entries = @($group.Group | Sort-Object Name | ForEach-Object {
    $parts = @($relative.Split("/") + $_.Name | ForEach-Object { [uri]::EscapeDataString($_) })
    [ordered]@{ name = $_.Name; url = ($parts -join "/") }
  })
  $folders += [ordered]@{ path = $relative; files = $entries }
}

# ================================
#   WRITE
# ================================

$data = [ordered]@{
  updated = (Get-Date).ToString("yyyy-MM-dd HH:mm")
  folders = @($folders | Sort-Object { $_.path })
}
$json = $data | ConvertTo-Json -Depth 6 -Compress
$js = "(function () {`n  `"use strict`";`n`n  window.SECTION_FINDER_LOCAL_IMAGES = $json;`n})();`n"
[IO.File]::WriteAllText($outPath, $js, $utf8)

Write-Output "Folders: $($folders.Count), images: $($files.Count)"
Write-Output "Wrote $outPath"
