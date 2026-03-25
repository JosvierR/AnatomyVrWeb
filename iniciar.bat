@echo off
setlocal
cd /d "%~dp0"

if exist "C:\Program Files\nodejs\npm.cmd" (
  set "PATH=C:\Program Files\nodejs;%PATH%"
) else if exist "%LOCALAPPDATA%\Programs\nodejs\npm.cmd" (
  set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
) else (
  echo No se encontro Node.js. Instala Node LTS desde https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo No hay node_modules. Ejecuta primero instalar.bat
  pause
  exit /b 1
)

echo Abriendo el servidor de desarrollo...
echo En el navegador: http://localhost:5173
echo Cierra esta ventana para detener el servidor.
echo.
call npm.cmd run dev
pause
