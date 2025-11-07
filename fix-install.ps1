# Fix npm install issues - comprehensive solution
Write-Host "=== Fixing npm installation issues ===" -ForegroundColor Cyan

# Step 1: Kill any Node processes that might be locking files
Write-Host "`n[1/5] Stopping Node processes..." -ForegroundColor Yellow
$nodeProcesses = Get-Process -Name node -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    $nodeProcesses | Stop-Process -Force
    Write-Host "   Stopped $($nodeProcesses.Count) Node process(es)" -ForegroundColor Green
    Start-Sleep -Seconds 2
} else {
    Write-Host "   No Node processes found" -ForegroundColor Green
}

# Step 2: Remove node_modules with retry logic
Write-Host "`n[2/5] Removing node_modules..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    $maxRetries = 3
    $retryCount = 0
    $removed = $false
    
    while ($retryCount -lt $maxRetries -and -not $removed) {
        try {
            Remove-Item -Path "node_modules" -Recurse -Force -ErrorAction Stop
            Write-Host "   Successfully removed node_modules" -ForegroundColor Green
            $removed = $true
        } catch {
            $retryCount++
            if ($retryCount -lt $maxRetries) {
                Write-Host "   Attempt $retryCount failed. Retrying in 3 seconds..." -ForegroundColor Yellow
                Start-Sleep -Seconds 3
                # Try to kill processes again
                Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
            } else {
                Write-Host "   Warning: Could not fully remove node_modules. Some files may be locked." -ForegroundColor Yellow
                Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
            }
        }
    }
} else {
    Write-Host "   node_modules not found" -ForegroundColor Green
}

# Step 3: Remove package-lock.json
Write-Host "`n[3/5] Removing package-lock.json..." -ForegroundColor Yellow
if (Test-Path "package-lock.json") {
    Remove-Item -Path "package-lock.json" -Force -ErrorAction SilentlyContinue
    Write-Host "   Removed package-lock.json" -ForegroundColor Green
} else {
    Write-Host "   package-lock.json not found" -ForegroundColor Green
}

# Step 4: Add patch-package to devDependencies if not present
Write-Host "`n[4/5] Ensuring patch-package is in package.json..." -ForegroundColor Yellow
$packageJson = Get-Content "package.json" -Raw | ConvertFrom-Json
$needsUpdate = $false

if (-not $packageJson.devDependencies.'patch-package') {
    if (-not $packageJson.devDependencies) {
        $packageJson | Add-Member -MemberType NoteProperty -Name "devDependencies" -Value @{} -Force
    }
    $packageJson.devDependencies.'patch-package' = '^8.0.0'
    $needsUpdate = $true
    Write-Host "   Added patch-package to devDependencies" -ForegroundColor Green
} else {
    Write-Host "   patch-package already in devDependencies" -ForegroundColor Green
}

if ($needsUpdate) {
    $packageJson | ConvertTo-Json -Depth 10 | Set-Content "package.json"
    Write-Host "   Updated package.json" -ForegroundColor Green
}

# Step 5: Clear npm cache and install
Write-Host "`n[5/5] Clearing npm cache..." -ForegroundColor Yellow
npm cache clean --force | Out-Null
Write-Host "   npm cache cleared" -ForegroundColor Green

Write-Host "`n=== Starting npm install ===" -ForegroundColor Cyan
Write-Host "This may take a few minutes..." -ForegroundColor Yellow

# Install with ignore-scripts first to avoid postinstall issues, then install normally
npm install --ignore-scripts
if ($LASTEXITCODE -eq 0) {
    Write-Host "`nInitial install complete. Installing patch-package..." -ForegroundColor Green
    npm install patch-package --save-dev --ignore-scripts
    Write-Host "`nRunning postinstall scripts..." -ForegroundColor Yellow
    npm rebuild
} else {
    Write-Host "`nInstallation failed. Trying alternative approach..." -ForegroundColor Red
    Write-Host "Attempting direct install..." -ForegroundColor Yellow
    npm install
}

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n=== Installation completed successfully! ===" -ForegroundColor Green
    Write-Host "You can now run: npm run dev" -ForegroundColor Cyan
} else {
    Write-Host "`n=== Installation encountered errors ===" -ForegroundColor Red
    Write-Host "Please check the error messages above." -ForegroundColor Yellow
}

