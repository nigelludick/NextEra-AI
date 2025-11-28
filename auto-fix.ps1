Write-Host "🔧 Starting Auto-Fix for NextEra AI..." -ForegroundColor Cyan

# 1. Go to project folder
$projectPath = "C:\Users\Nigel.Ludick\Desktop\NextEra AI"
Set-Location $projectPath
Write-Host "📂 Project directory set to: $projectPath"

# 2. Kill any running Node processes
Write-Host "🛑 Killing Node processes..."
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# 3. Fix permissions
Write-Host "🔐 Fixing project folder permissions..."
icacls $projectPath /grant:r "$($env:USERNAME):(OI)(CI)F" /t /q

# 4. Delete corrupted Prisma folders
Write-Host "🧹 Cleaning old Prisma client..."
Remove-Item -Recurse -Force "$projectPath\node_modules\.prisma" -ErrorAction SilentlyContinue

# 5. Delete node_modules & package-lock.json
Write-Host "🧽 Removing node_modules and lock file..."
Remove-Item -Recurse -Force "$projectPath\node_modules" -ErrorAction SilentlyContinue
Remove-Item -Force "$projectPath\package-lock.json" -ErrorAction SilentlyContinue

# 6. Install fresh dependencies
Write-Host "📦 Reinstalling dependencies..."
npm install

# 7. Validate Supabase connection (simple ping test)
Write-Host "🌐 Checking Supabase connectivity..."
$envFile = Get-Content "$projectPath\.env"
$dbUrl = ($envFile | Select-String -Pattern "DATABASE_URL").ToString().Split("=")[1].Trim('"')

try {
    $dbHost = $dbUrl.Split("@")[1].Split(":")[0]
    Write-Host "Testing connection to: $dbHost"
    
    $connection = Test-NetConnection -ComputerName $dbHost -Port 5432 -WarningAction SilentlyContinue
    
    if (!$connection.TcpTestSucceeded) {
        Write-Host "⚠️ Your Supabase database is NOT responding." -ForegroundColor Yellow
        Write-Host "➡️ Go to Supabase Dashboard and click **Resume Project**." -ForegroundColor Yellow
        Write-Host "🔗 https://supabase.com/dashboard" -ForegroundColor Cyan
        Write-Host "⏳ After resuming, run this script again." -ForegroundColor Yellow
        exit
    }
    
    Write-Host "✅ Supabase appears online." -ForegroundColor Green
}
catch {
    Write-Host "⚠️ Unable to ping database. It is likely PAUSED." -ForegroundColor Yellow
    Write-Host "➡️ Resume your database in Supabase Dashboard:" -ForegroundColor Yellow
    Write-Host "   https://supabase.com/dashboard" -ForegroundColor Cyan
    exit
}

# 8. Generate Prisma client
Write-Host "⚙️ Running: npx prisma generate..." -ForegroundColor Cyan
npx prisma generate

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Prisma generate failed!" -ForegroundColor Red
    exit
}

# 9. Push schema to Supabase
Write-Host "📤 Pushing Prisma schema..." -ForegroundColor Cyan
npx prisma db push

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Prisma db push failed!" -ForegroundColor Red
    Write-Host "💡 Make sure your Supabase database is active." -ForegroundColor Yellow
    exit
}

Write-Host ""
Write-Host "✅ ✅ ✅ AUTO-FIX COMPLETE! ✅ ✅ ✅" -ForegroundColor Green
Write-Host ""
Write-Host "🎉 Your NextEra AI project is ready!" -ForegroundColor Cyan
Write-Host ""
Write-Host "To start the development server, run:" -ForegroundColor Yellow
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Or press Enter to start it now..."
$response = Read-Host

if ($response -eq "" -or $response -eq "y" -or $response -eq "yes") {
    Write-Host "🚀 Starting dev server..." -ForegroundColor Cyan
    npm run dev
}
