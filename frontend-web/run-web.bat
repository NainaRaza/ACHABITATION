@echo off
cd /d %~dp0
where node >nul 2>nul
if %ERRORLEVEL%==0 (
  node scripts\static-server.mjs
  exit /b %ERRORLEVEL%
)
where py >nul 2>nul
if %ERRORLEVEL%==0 (
  py -m http.server 5173
  exit /b %ERRORLEVEL%
)
where python >nul 2>nul
if %ERRORLEVEL%==0 (
  python -m http.server 5173
  exit /b %ERRORLEVEL%
)
echo Node ou Python est requis pour servir le front web statique. Aucun npm install n'est necessaire.
exit /b 1
