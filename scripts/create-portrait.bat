@echo off
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0create-portrait.ps1"
if errorlevel 1 (
  echo.
  echo Could not create the JPG. Make sure PowerShell is available.
  pause
)
