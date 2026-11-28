# Full workflow test script - CORRECTED

Write-Host "================================================" -ForegroundColor Cyan
Write-Host "STEP 2: TESTING FULL WORKFLOW" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan

# 2.1 Register (use different email this time)
Write-Host "`n[1/5] REGISTER..." -ForegroundColor Yellow
$timestamp = Get-Date -Format "yyyyMMddHHmmss"
$testEmail = "vraj_$timestamp@test.com"

$registerBody = @{
    email = $testEmail
    password = "password123"
} | ConvertTo-Json

try {
    $registerRes = Invoke-WebRequest -Uri http://localhost:3000/api/auth/register `
      -Method POST `
      -Headers @{"Content-Type"="application/json"} `
      -Body $registerBody `
      -UseBasicParsing -ErrorAction Stop

    $registerData = $registerRes.Content | ConvertFrom-Json
    Write-Host "✅ Register: $($registerData.message)" -ForegroundColor Green
    Write-Host "   Email: $testEmail" -ForegroundColor Cyan
    $token = $registerData.data.token
    Write-Host "   Token: $($token.Substring(0, 30))..." -ForegroundColor Cyan
} catch {
    Write-Host "❌ Register failed: $_" -ForegroundColor Red
    exit 1
}

# 2.2 Login
Write-Host "`n[2/5] LOGIN..." -ForegroundColor Yellow
$loginBody = @{
    email = $testEmail
    password = "password123"
} | ConvertTo-Json

try {
    $loginRes = Invoke-WebRequest -Uri http://localhost:3000/api/auth/login `
      -Method POST `
      -Headers @{"Content-Type"="application/json"} `
      -Body $loginBody `
      -UseBasicParsing -ErrorAction Stop

    $loginData = $loginRes.Content | ConvertFrom-Json
    Write-Host "✅ Login: $($loginData.message)" -ForegroundColor Green
    $token = $loginData.data.token
    Write-Host "   Token: $($token.Substring(0, 30))..." -ForegroundColor Cyan
} catch {
    Write-Host "❌ Login failed: $_" -ForegroundColor Red
    exit 1
}

# 2.3 Create Task
Write-Host "`n[3/5] CREATE TASK..." -ForegroundColor Yellow
$taskBody = @{
    title = "Build a React component library"
    description = "Create reusable components for the portfolio"
    completed = $false
} | ConvertTo-Json

try {
    $taskRes = Invoke-WebRequest -Uri http://localhost:3000/api/tasks `
      -Method POST `
      -Headers @{
        "Content-Type" = "application/json"
        "Authorization" = "Bearer $token"
      } `
      -Body $taskBody `
      -UseBasicParsing -ErrorAction Stop

    $taskData = $taskRes.Content | ConvertFrom-Json
    Write-Host "✅ Task created: $($taskData.data.title)" -ForegroundColor Green
    Write-Host "   ID: $($taskData.data._id)" -ForegroundColor Cyan
    Write-Host "   Description: $($taskData.data.description)" -ForegroundColor Cyan
} catch {
    Write-Host "❌ Create task failed: $_" -ForegroundColor Red
    exit 1
}

# 2.4 List Tasks
Write-Host "`n[4/5] LIST TASKS..." -ForegroundColor Yellow
try {
    $listRes = Invoke-WebRequest -Uri http://localhost:3000/api/tasks `
      -Method GET `
      -Headers @{
        "Authorization" = "Bearer $token"
      } `
      -UseBasicParsing -ErrorAction Stop

    $listData = $listRes.Content | ConvertFrom-Json
    Write-Host "✅ Found $($listData.data.Count) task(s)" -ForegroundColor Green
    foreach($task in $listData.data) {
        Write-Host "   - [$($task._id)] $($task.title) (Completed: $($task.completed))" -ForegroundColor Cyan
    }
} catch {
    Write-Host "❌ List tasks failed: $_" -ForegroundColor Red
    exit 1
}

# 2.5 Check Cache Stats
Write-Host "`n[5/5] CHECK CACHE STATS..." -ForegroundColor Yellow
try {
    $cacheRes = Invoke-WebRequest -Uri http://localhost:3000/cache/stats `
      -Method GET `
      -UseBasicParsing -ErrorAction Stop

    $cacheData = $cacheRes.Content | ConvertFrom-Json
    Write-Host "✅ Cache stats retrieved" -ForegroundColor Green
    Write-Host "   Total requests: $($cacheData.stats.totalRequests)" -ForegroundColor Cyan
    Write-Host "   Cache hits: $($cacheData.stats.hits)" -ForegroundColor Cyan
    Write-Host "   Cache misses: $($cacheData.stats.misses)" -ForegroundColor Cyan
    Write-Host "   Hit rate: $([math]::Round(($cacheData.stats.hits / $cacheData.stats.totalRequests * 100), 2))%" -ForegroundColor Cyan
} catch {
    Write-Host "⚠️  Cache stats endpoint not found (optional)" -ForegroundColor Yellow
}

# 2.6 Check Events Stats
Write-Host "`n[BONUS] CHECK EVENT STATS..." -ForegroundColor Yellow
try {
    $eventsRes = Invoke-WebRequest -Uri http://localhost:3000/events/stats `
      -Method GET `
      -UseBasicParsing -ErrorAction Stop

    $eventsData = $eventsRes.Content | ConvertFrom-Json
    Write-Host "✅ Event stats retrieved" -ForegroundColor Green
    Write-Host "   Total events: $($eventsData.stats.totalEvents)" -ForegroundColor Cyan
} catch {
    Write-Host "⚠️  Event stats endpoint not found (optional)" -ForegroundColor Yellow
}

Write-Host "`n================================================" -ForegroundColor Green
Write-Host "✅ WORKFLOW TEST COMPLETE!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green

Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Verify in MongoDB Compass:" -ForegroundColor Yellow
Write-Host "   - Database: task-management" -ForegroundColor Cyan
Write-Host "   - Collections: users (should have 1+ docs), tasks (should have 1+ docs)" -ForegroundColor Cyan
Write-Host "`n2. Verify .env is in .gitignore" -ForegroundColor Yellow
Write-Host "`n3. Push to GitHub:" -ForegroundColor Yellow
Write-Host "   git add . && git commit -m 'Complete task management API with caching, events, and AI'" -ForegroundColor Cyan
Write-Host "   git push -u origin main" -ForegroundColor Cyan
