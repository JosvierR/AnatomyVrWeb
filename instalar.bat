@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"

REM Añade Node al PATH solo para esta ventana (no requiere reiniciar Cursor)
if exist "C:\Program Files\nodejs\npm.cmd" (
  set "PATH=C:\Program Files\nodejs;%PATH%"
) else if exist "%LOCALAPPDATA%\Programs\nodejs\npm.cmd" (
  set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
) else (
  echo No se encontro Node.js en las rutas habituales.
  echo Instala Node LTS desde https://nodejs.org o ajusta este .bat con tu ruta a npm.cmd
  pause
  exit /b 1
)

echo Ejecutando: npm install
call npm.cmd install
if errorlevel 1 (
  echo.
  echo Fallo npm install. Copia el mensaje de error de arriba.
  pause
  exit /b 1
)
echo.
echo Listo. Ahora puedes ejecutar iniciar.bat o: npm run dev
pause
