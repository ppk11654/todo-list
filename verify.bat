@echo off
SET ERRORS=0
SET WARNINGS=0

echo ==========================================
echo P6 Final Verification (Neon Todo)
echo ==========================================

echo [1/6] Directory Structure Check
if exist "frontend" if exist "backend" if exist "frontend\server.js" if exist "backend\app\main.py" (
    echo OK: Structure is correct
) else (
    echo FAIL: Structure is incorrect
    SET /A ERRORS+=1
)

echo [2/6] Dependency Files Check
if exist "frontend\package.json" (echo OK: frontend/package.json exists) else (echo FAIL: frontend/package.json missing && SET /A ERRORS+=1)
if exist "backend\pyproject.toml" (echo OK: backend/pyproject.toml exists) else (echo FAIL: backend/pyproject.toml missing && SET /A ERRORS+=1)

echo [3/6] Startup Scripts Check
if exist "start_all.bat" (echo OK: start_all.bat exists) else (echo FAIL: start_all.bat missing && SET /A ERRORS+=1)
if exist "start_all.sh" (echo OK: start_all.sh exists) else (echo FAIL: start_all.sh missing && SET /A ERRORS+=1)

echo [4/6] README Check
if exist "README.md" (
    echo OK: README.md exists
) else (
    echo FAIL: README.md missing
    SET /A ERRORS+=1
)

echo [5/6] Database Directory Check
if exist "backend\data" (
    echo OK: backend/data exists
) else (
    echo WARN: backend/data missing (will be created automatically)
    SET /A WARNINGS+=1
)

echo ==========================================
echo SUMMARY
echo ==========================================
echo Errors: %ERRORS%
echo Warnings: %WARNINGS%

if %ERRORS% GTR 0 (
    echo VERIFICATION FAILED
    exit /b 1
) else (
    echo VERIFICATION PASSED
    exit /b 0
)
