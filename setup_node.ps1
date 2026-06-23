# setup_node.ps1
# Automate local Node.js portable setup for Aura Bridal

$NodeVersion = "v20.20.2"
$ZipUrl = "https://nodejs.org/dist/$NodeVersion/node-$NodeVersion-win-x64.zip"
$NodeDir = Join-Path $PSScriptRoot ".node"
$ZipPath = Join-Path $NodeDir "node.zip"

Write-Host "Creating local Node directory at: $NodeDir"
if (-not (Test-Path $NodeDir)) {
    New-Item -ItemType Directory -Path $NodeDir | Out-Null
}

Write-Host "Downloading Node.js $NodeVersion from $ZipUrl..."
curl.exe -L -o $ZipPath $ZipUrl

if (-not (Test-Path $ZipPath)) {
    Write-Error "Failed to download Node.js archive."
    exit 1
}

Write-Host "Extracting Node.js archive..."
Expand-Archive -Path $ZipPath -DestinationPath $NodeDir -Force

Write-Host "Cleaning up ZIP file..."
Remove-Item -Path $ZipPath -Force

# Locate extracted node directory
$ExtractedDir = Get-ChildItem -Path $NodeDir -Directory | Where-Object { $_.Name -like "node-*" } | Select-Object -First 1

if ($ExtractedDir) {
    $NodeExe = Join-Path $ExtractedDir.FullName "node.exe"
    $NpmCmd = Join-Path $ExtractedDir.FullName "npm.cmd"
    Write-Host "Node.js successfully configured!"
    Write-Host "Node path: $NodeExe"
    Write-Host "Node version:"
    & $NodeExe -v
    Write-Host "NPM version:"
    & $NpmCmd -v
} else {
    Write-Error "Could not locate extracted Node directory."
    exit 1
}
