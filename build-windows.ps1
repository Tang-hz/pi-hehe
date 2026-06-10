# Build script for pi hehe desktop app (Windows)
# Usage: .\build-windows.ps1

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

function Write-Step {
    param([string]$Message)
    Write-Host "[build] $Message" -ForegroundColor Cyan
}

# Check prerequisites
Write-Step "Checking prerequisites..."

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    throw "Node.js is not installed. Please install Node.js first."
}

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    throw "npm is not installed. Please install npm first."
}

# Install dependencies
Write-Step "Installing dependencies..."
npm install
if ($LASTEXITCODE -ne 0) {
    throw "npm install failed"
}

# Build the app
Write-Step "Building Electron app..."
npx electron-builder --win --x64 --publish never
if ($LASTEXITCODE -ne 0) {
    throw "electron-builder failed"
}

Write-Step "Build complete!"
Write-Step "Output directory: dist/"

# List output files
$distDir = Join-Path $PSScriptRoot "dist"
if (Test-Path $distDir) {
    Write-Step "Built files:"
    Get-ChildItem -Path $distDir -File | ForEach-Object {
        Write-Host "  - $($_.Name)" -ForegroundColor Green
    }
}
