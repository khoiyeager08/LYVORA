@echo off
chcp 65001 >nul
cd /d "%~dp0"
py -3 tools\build_release.py
if errorlevel 1 (
  echo.
  echo BUILD THAT BAI. Kiem tra thong bao loi o tren.
  pause
  exit /b 1
)
echo.
echo BUILD THANH CONG. Xem thu muc dist va releases.
pause
