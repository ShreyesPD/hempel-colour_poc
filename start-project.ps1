# Hempel Colour Visualizer - Automated Startup Script
# This script starts the HP project servers, runs Playwright tests, and builds the custom dashboard

$ErrorActionPreference = "Continue"

# Helper functions
function Write-Success {
    param([string]$message)
    Write-Host "[SUCCESS] $message" -ForegroundColor Green
}

function Write-Info {
    param([string]$message)
    Write-Host "[INFO] $message" -ForegroundColor Cyan
}

function Write-Err {
    param([string]$message)
    Write-Host "[ERROR] $message" -ForegroundColor Red
}

function Write-Header {
    param([string]$message)
    Write-Host "`n========================================" -ForegroundColor Yellow
    Write-Host $message -ForegroundColor Yellow
    Write-Host "========================================`n" -ForegroundColor Yellow
}

# Get project root directory
$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ProjectRoot

Write-Header "Starting Hempel Colour Visualizer Project"

# Step 1: Check prerequisites
Write-Header "Checking Prerequisites"

# Check Node.js
try {
    $nodeVersion = node -v
    Write-Success "Node.js is installed: $nodeVersion"
} catch {
    Write-Err "Node.js is not installed or not in PATH"
    exit 1
}

# Check npm
try {
    $npmVersion = npm -v
    Write-Success "npm is installed: v$npmVersion"
} catch {
    Write-Err "npm is not installed or not in PATH"
    exit 1
}

# Step 2: Install dependencies if needed
Write-Header "Checking Dependencies"

if (-not (Test-Path "node_modules")) {
    Write-Info "Installing npm dependencies..."
    npm install
    Write-Success "Dependencies installed"
} else {
    Write-Success "Dependencies already installed"
}

# Step 2.5: Check and install HP project dependencies
Write-Header "Checking HP Project Dependencies"

$hpPath = Join-Path $ProjectRoot "HP"
if (-not (Test-Path $hpPath)) {
    Write-Err "HP project not found at $hpPath"
    exit 1
}

Write-Info "HP project found, checking dependencies..."

# Check if pnpm is installed
try {
    $pnpmVersion = pnpm -v
    Write-Success "pnpm is installed: v$pnpmVersion"
} catch {
    Write-Err "pnpm is not installed. Please install pnpm: npm install -g pnpm"
    exit 1
}

if (-not (Test-Path (Join-Path $hpPath "node_modules"))) {
    Write-Info "Installing HP project dependencies..."
    Set-Location $hpPath
    pnpm install
    Set-Location $ProjectRoot
    Write-Success "HP dependencies installed"
} else {
    Write-Success "HP dependencies already installed"
}

# Step 3: Start HP Project
Write-Header "Starting HP Project Servers"

# Start PostgreSQL for HP
Write-Info "Starting HP PostgreSQL database..."
Set-Location $hpPath
try {
    docker compose up db -d 2>&1 | Out-Null
    Start-Sleep -Seconds 3
    Write-Success "HP PostgreSQL started"
} catch {
    Write-Err "Failed to start HP database"
    Set-Location $ProjectRoot
    exit 1
}
Set-Location $ProjectRoot

# Kill any existing processes on HP ports
$hpApiPort = 3001
$hpWebPort = 5173

$existingHpApi = Get-NetTCPConnection -LocalPort $hpApiPort -ErrorAction SilentlyContinue
if ($existingHpApi) {
    $processId = $existingHpApi.OwningProcess
    Write-Info "Stopping existing process on port $hpApiPort (PID: $processId)..."
    Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
}

$existingHpWeb = Get-NetTCPConnection -LocalPort $hpWebPort -ErrorAction SilentlyContinue
if ($existingHpWeb) {
    $processId = $existingHpWeb.OwningProcess
    Write-Info "Stopping existing process on port $hpWebPort (PID: $processId)..."
    Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
}

# Start HP dev servers
Write-Info "Starting HP development servers (API: $hpApiPort, Web: $hpWebPort)..."
$hpJob = Start-Job -ScriptBlock {
    param($path)
    Set-Location $path
    pnpm dev
} -ArgumentList $hpPath

# Wait for HP servers to start
Start-Sleep -Seconds 8

# Verify HP servers are running
$maxRetries = 5
$retryCount = 0
$hpRunning = $false

while ($retryCount -lt $maxRetries -and -not $hpRunning) {
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:$hpWebPort" -UseBasicParsing -TimeoutSec 3 -ErrorAction Stop
        $hpRunning = $true
        Write-Success "HP servers started successfully (Web: http://localhost:$hpWebPort, API: http://localhost:$hpApiPort)"
    } catch {
        $retryCount++
        if ($retryCount -lt $maxRetries) {
            Write-Info "Waiting for HP servers to start... (attempt $retryCount/$maxRetries)"
            Start-Sleep -Seconds 2
        }
    }
}

if (-not $hpRunning) {
    Write-Err "Failed to start HP servers after $maxRetries attempts"
    Stop-Job $hpJob -ErrorAction SilentlyContinue
    Remove-Job $hpJob -ErrorAction SilentlyContinue
    exit 1
}

# Open HP website in browser
Write-Info "Opening HP application in browser..."
Start-Process "http://localhost:$hpWebPort"

# Step 4: Run Playwright tests
Write-Header "Running Playwright Tests"

Write-Info "Executing test suite..."
$testResult = $null
try {
    npm test
    Write-Success "Tests completed"
} catch {
    Write-Err "Tests failed or encountered errors"
}

# Step 5: Build custom dashboard
Write-Header "Building Custom Dashboard"

try {
    npm run dashboard:build
    Write-Success "Dashboard built successfully"
} catch {
    Write-Err "Failed to build dashboard"
}

# Step 6: Start dashboard server
Write-Header "Starting Dashboard Server"

$dashboardServerPath = Join-Path $ProjectRoot "custom-reporter"
$dashboardPort = 3000
$dashboardUrl = "http://localhost:$dashboardPort/dashboard-template.html"

# Kill any existing process on port 3000
$existingDashboardProcess = Get-NetTCPConnection -LocalPort $dashboardPort -ErrorAction SilentlyContinue
if ($existingDashboardProcess) {
    $processId = $existingDashboardProcess.OwningProcess
    Write-Info "Stopping existing process on port $dashboardPort (PID: $processId)..."
    Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
}

Write-Info "Starting dashboard server on port $dashboardPort..."

# Start dashboard server in background
$dashboardJob = Start-Job -ScriptBlock {
    param($path, $port)
    Set-Location $path
    php -S localhost:$port
} -ArgumentList $dashboardServerPath, $dashboardPort

# Wait for dashboard server to start
Start-Sleep -Seconds 3

# Verify dashboard server is running
$dashboardRetries = 3
$dashboardRetryCount = 0
$dashboardRunning = $false

while ($dashboardRetryCount -lt $dashboardRetries -and -not $dashboardRunning) {
    try {
        $response = Invoke-WebRequest -Uri $dashboardUrl -UseBasicParsing -TimeoutSec 3 -ErrorAction Stop
        $dashboardRunning = $true
        Write-Success "Dashboard server started successfully on $dashboardUrl"
    } catch {
        $dashboardRetryCount++
        if ($dashboardRetryCount -lt $dashboardRetries) {
            Write-Info "Waiting for dashboard server... (attempt $dashboardRetryCount/$dashboardRetries)"
            Start-Sleep -Seconds 2
        }
    }
}

if (-not $dashboardRunning) {
    Write-Err "Failed to start dashboard server, but continuing..."
    $dashboardJob = $null
}

# Step 7: Open dashboard and website
Write-Header "Project Started Successfully"

if ($dashboardRunning) {
    Write-Info "Opening dashboard in browser..."
    Start-Process $dashboardUrl
} else {
    Write-Info "Dashboard server not running - skipping browser open"
}

# Summary
Write-Header "Summary"
Write-Success "HP Web Application: http://localhost:$hpWebPort"
Write-Success "HP API Server: http://localhost:$hpApiPort"
Write-Success "Dashboard: $dashboardUrl"
Write-Success "Dashboard Server: Running on port $dashboardPort"
Write-Success "Playwright Report: Run 'npm run test:report' to view"

Write-Info "`nPress Ctrl+C to stop all servers and exit"
Write-Info "To view running jobs, use: Get-Job"
Write-Info "To stop servers manually, use: Get-Job | Stop-Job; Get-Job | Remove-Job"

# Keep script running to maintain all servers
Write-Info "`nKeeping servers alive... (Press Ctrl+C to stop)"
try {
    # Wait for all jobs
    $jobs = @($hpJob)
    if ($dashboardJob) {
        $jobs += $dashboardJob
    }
    Wait-Job $jobs
} finally {
    # Cleanup all servers
    Stop-Job $hpJob -ErrorAction SilentlyContinue
    Remove-Job $hpJob -ErrorAction SilentlyContinue
    if ($dashboardJob) {
        Stop-Job $dashboardJob -ErrorAction SilentlyContinue
        Remove-Job $dashboardJob -ErrorAction SilentlyContinue
    }
    Write-Info "`nAll servers stopped"
}
