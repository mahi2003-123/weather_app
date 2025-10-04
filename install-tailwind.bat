@echo off
echo Installing Tailwind CSS dependencies...
echo.

REM Check if npm is available
npm --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org first.
    echo.
    pause
    exit /b 1
)

echo npm is available. Installing Tailwind CSS...
echo.

REM Install Tailwind CSS and dependencies
npm install -D tailwindcss postcss autoprefixer

if errorlevel 1 (
    echo.
    echo ERROR: Failed to install Tailwind CSS dependencies.
    echo Please check your internet connection and try again.
    echo.
    pause
    exit /b 1
)

echo.
echo SUCCESS: Tailwind CSS dependencies installed successfully!
echo.
echo Configuration files are already set up:
echo - tailwind.config.js
echo - postcss.config.js
echo - src/index.css (with Tailwind directives)
echo.
echo You can now run: npm start
echo.
pause
