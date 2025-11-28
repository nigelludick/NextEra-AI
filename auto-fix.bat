@echo off
echo.
echo ========================================
echo   NextEra AI - Auto Fix Script
echo ========================================
echo.
echo This will:
echo  - Fix file permissions
echo  - Clean and reinstall dependencies
echo  - Check database connection
echo  - Setup Prisma
echo.
echo Press any key to continue...
pause >nul

powershell -ExecutionPolicy Bypass -File "%~dp0auto-fix.ps1"

pause
