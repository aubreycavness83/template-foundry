# ================================
#   PUBLISH SHARED COPY
#   Builds the public GitHub copy of Template Foundry without your
#   photos. Your local template-foundry/ folder is never changed.
#   Left out of the shared copy:
#     - image-library.js (ImageKit photo list) -> empty stub
#     - local-images.js and images/ (your own photos) -> empty stub
#     - reference/ (raw ImageKit export)
#   Preview only:
#     powershell -ExecutionPolicy Bypass -File template-foundry/tools/publish.ps1
#   Commit and push:
#     powershell -ExecutionPolicy Bypass -File template-foundry/tools/publish.ps1 -Push
# ================================

param(
  [switch]$Push,
  [string]$Message = "Update Template Foundry",
  [string]$Repo = "https://github.com/aubreycavness83/template-foundry.git",
  [string]$WorkDir = (Join-Path $env:TEMP "template-foundry-publish")
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)
$skip = @(".git", "reference", "images", "image-library.js", "local-images.js")

# ================================
#   1. REBUILD EXPORT DATA
# ================================

& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot "build-export.ps1")
if ($LASTEXITCODE -ne 0) { throw "build-export.ps1 failed." }

# ================================
#   2. FRESH CLONE
# ================================

if (Test-Path $WorkDir) {
  Remove-Item -Recurse -Force $WorkDir
}
git clone --quiet $Repo $WorkDir
if ($LASTEXITCODE -ne 0) { throw "git clone failed." }

Get-ChildItem -Force $WorkDir | Where-Object { $_.Name -ne ".git" } |
  Remove-Item -Recurse -Force

# ================================
#   3. COPY THE TOOL
# ================================

Get-ChildItem -Force $root | Where-Object { $skip -notcontains $_.Name } |
  ForEach-Object { Copy-Item -Recurse -Force $_.FullName $WorkDir }

New-Item -ItemType Directory -Force (Join-Path $WorkDir "images") | Out-Null
[IO.File]::WriteAllText((Join-Path $WorkDir "images/.gitkeep"), "", $utf8)

# ================================
#   4. EMPTY PHOTO LISTS
# ================================

$stub = @'
(function () {
  "use strict";

  window.LIBRARY_NAME = {"updated":"","shared":true,"folders":[]};
})();
'@

[IO.File]::WriteAllText((Join-Path $WorkDir "image-library.js"),
  $stub.Replace("LIBRARY_NAME", "SECTION_FINDER_IMAGES"), $utf8)
[IO.File]::WriteAllText((Join-Path $WorkDir "local-images.js"),
  $stub.Replace("LIBRARY_NAME", "SECTION_FINDER_LOCAL_IMAGES"), $utf8)

# ================================
#   5. REVIEW OR PUSH
# ================================

Push-Location $WorkDir
try {
  git add -A
  Write-Output "Changes in the shared copy ($WorkDir):"
  git status --short
  if (-not $Push) {
    Write-Output "Preview only. Run again with -Push to commit and push."
    return
  }
  git diff --cached --quiet
  if ($LASTEXITCODE -eq 0) {
    Write-Output "Nothing changed. Nothing pushed."
    return
  }
  git commit --quiet -m $Message
  git push --quiet origin HEAD:main
  if ($LASTEXITCODE -ne 0) { throw "git push failed." }
  Write-Output "Pushed to $Repo"
} finally {
  Pop-Location
}
