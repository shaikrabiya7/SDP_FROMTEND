# Cleanup script for npm installation issues on Windows
Write-Host "Cleaning up npm installation issues..." -ForegroundColor Yellow

# Step 1: Kill any Node processes that might be locking files
Write-Host "`nStep 1: Stopping Node processes..." -ForegroundColor Cyan
$nodeProcesses = Get-Process -Name node -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    $nodeProcesses | Stop-Process -Force
    Write-Host "Stopped $($nodeProcesses.Count) Node process(es)" -ForegroundColor Green
} else {
    Write-Host "No Node processes found" -ForegroundColor Green
}

# Step 2: Wait a moment for file handles to release
Write-Host "`nStep 2: Waiting for file handles to release..." -ForegroundColor Cyan
Start-Sleep -Seconds 2

# Step 3: Remove node_modules if it exists
Write-Host "`nStep 3: Removing node_modules..." -ForegroundColor Cyan
if (Test-Path "node_modules") {
    try {
        Remove-Item -Path "node_modules" -Recurse -Force -ErrorAction Stop
        Write-Host "Successfully removed node_modules" -ForegroundColor Green
    } catch {
        Write-Host "Warning: Could not fully remove node_modules. You may need to close other applications." -ForegroundColor Yellow
        Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    }
} else {
    Write-Host "node_modules not found" -ForegroundColor Green
}

# Step 4: Remove package-lock.json if it exists
Write-Host "`nStep 4: Removing package-lock.json..." -ForegroundColor Cyan
if (Test-Path "package-lock.json") {
    Remove-Item -Path "package-lock.json" -Force
    Write-Host "Removed package-lock.json" -ForegroundColor Green
} else {
    Write-Host "package-lock.json not found" -ForegroundColor Green
}

# Step 5: Clear npm cache
Write-Host "`nStep 5: Clearing npm cache..." -ForegroundColor Cyan
npm cache clean --force
Write-Host "npm cache cleared" -ForegroundColor Green

Write-Host "`nCleanup complete! You can now run: npm install" -ForegroundColor Green

