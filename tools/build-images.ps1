# ================================
#   BUILD IMAGE LIBRARY
#   Lists ImageKit folders and writes image-library.js for the Images tab.
#   API mode needs IMAGEKIT_PRIVATE_KEY in the environment (process or user scope).
#   powershell -ExecutionPolicy Bypass -File template-foundry/tools/build-images.ps1
#   Export mode reads a saved ImageKit file list instead (no key needed):
#   powershell -ExecutionPolicy Bypass -File template-foundry/tools/build-images.ps1 -FromFile template-foundry/reference/imagekit-urls.json
# ================================

param(
  [string[]]$Roots = @("/aubrey_repo", "/nmg-bank"),
  [string]$FromFile
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$outPath = Join-Path $root "image-library.js"
$utf8 = New-Object System.Text.UTF8Encoding($false)

# ================================
#   IMAGE ENTRY
# ================================

function New-ImageEntry($item) {
  return [ordered]@{
    name = $item.name
    url = ([uri]$item.url).GetLeftPart([UriPartial]::Path)
    width = $item.width
    height = $item.height
  }
}

$folders = @()
$total = 0

if ($FromFile) {

  # ================================
  #   EXPORT MODE
  # ================================

  $items = [IO.File]::ReadAllText((Resolve-Path $FromFile), $utf8) | ConvertFrom-Json
  $images = @($items | Where-Object {
    $_.type -eq "file" -and $_.fileType -eq "image" -and $_.filePath -notmatch "cjs"
  })

  foreach ($group in ($images | Group-Object { $_.filePath.Substring(0, $_.filePath.LastIndexOf("/")) })) {
    $files = @($group.Group | ForEach-Object { New-ImageEntry $_ })
    $folders += [ordered]@{ path = $group.Name; files = @($files | Sort-Object { $_.name }) }
    $total += $files.Count
  }

} else {

  # ================================
  #   API MODE
  # ================================

  $key = $env:IMAGEKIT_PRIVATE_KEY
  if (-not $key) { $key = [Environment]::GetEnvironmentVariable("IMAGEKIT_PRIVATE_KEY", "User") }
  if (-not $key) {
    Write-Output "IMAGEKIT_PRIVATE_KEY is not set. See template-foundry/runbook.md, 'Load your ImageKit folders'."
    exit 1
  }

  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $token = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("${key}:"))
  $headers = @{ Authorization = "Basic $token" }

  function Get-FolderItems([string]$folder) {
    $items = @()
    $skip = 0
    do {
      $query = "path=$([uri]::EscapeDataString($folder))&type=all&limit=1000&skip=$skip"
      $raw = Invoke-RestMethod -Uri "https://api.imagekit.io/v1/files?$query" -Headers $headers -Method Get
      $page = @()
      foreach ($entry in $raw) { $page += $entry }
      $items += $page
      $skip += $page.Count
    } while ($page.Count -eq 1000)
    return $items
  }

  $queue = New-Object System.Collections.Queue
  foreach ($r in $Roots) { $queue.Enqueue($r) }

  while ($queue.Count -gt 0) {
    $folder = $queue.Dequeue()
    $files = @()

    foreach ($item in (Get-FolderItems $folder)) {
      if ($item.type -eq "folder") {
        $queue.Enqueue($item.folderPath)
      } elseif ($item.type -eq "file" -and $item.fileType -eq "image") {
        $files += New-ImageEntry $item
      }
    }

    if ($files.Count -gt 0) {
      $folders += [ordered]@{ path = $folder; files = @($files | Sort-Object { $_.name }) }
      $total += $files.Count
    }
  }
}

# ================================
#   WRITE
# ================================

$data = [ordered]@{
  updated = (Get-Date).ToString("yyyy-MM-dd HH:mm")
  folders = @($folders | Sort-Object { $_.path })
}
$json = $data | ConvertTo-Json -Depth 6 -Compress
$js = "(function () {`n  `"use strict`";`n`n  window.SECTION_FINDER_IMAGES = $json;`n})();`n"
[IO.File]::WriteAllText($outPath, $js, $utf8)

Write-Output "Folders: $($folders.Count), images: $total"
Write-Output "Wrote $outPath"
