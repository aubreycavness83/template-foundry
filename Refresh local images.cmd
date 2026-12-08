@echo off
rem Double-click after adding photos to the images folder, then reload Template Foundry.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\build-local-images.ps1"
pause
