@echo off
setlocal EnableDelayedExpansion
title Project Setup & Dev Server

:: ---------------------------------------------------------
:: 1. Check for Node.js (Required to run pnpm & Next.js/Vite)
:: ---------------------------------------------------------
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [!] Node.js is not installed or not in your PATH.
    set /p INSTALL_NODE="Would you like to install Node.js LTS via winget now? (Y/N): "
    if /i "!INSTALL_NODE!"=="Y" (
        echo [*] Installing Node.js LTS...
        winget install OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
        if !errorlevel! neq 0 (
            echo [X] Failed to install Node.js automatically. Please install it manually from https://nodejs.org
            pause
            exit /b 1
        )
        echo [!] Node.js installed. Please close this window and run start.bat again to refresh your PATH.
        pause
        exit /b 0
    ) else (
        echo [X] Node.js is required to continue. Exiting...
        pause
        exit /b 1
    )
)

:: ---------------------------------------------------------
:: 2. Check for pnpm (Offer Corepack or npm install if missing)
:: ---------------------------------------------------------
where pnpm >nul 2>&1
if %errorlevel% neq 0 (
    echo [!] pnpm is not installed.
    set /p INSTALL_PNPM="Would you like to install pnpm globally now? (Y/N): "
    if /i "!INSTALL_PNPM!"=="Y" (
        echo [*] Enabling pnpm via Corepack / npm...
        call corepack enable >nul 2>&1
        call corepack prepare pnpm@latest --activate >nul 2>&1
        where pnpm >nul 2>&1
        if !errorlevel! neq 0 (
            echo [*] Corepack unavailable, installing via npm...
            call npm install -g pnpm
        )
        where pnpm >nul 2>&1
        if !errorlevel! neq 0 (
            echo [X] Failed to install pnpm. Please run "npm install -g pnpm" manually.
            pause
            exit /b 1
        )
        echo [+] pnpm installed successfully!
    ) else (
        echo [X] pnpm is required to continue. Exiting...
        pause
        exit /b 1
    )
)

:: ---------------------------------------------------------
:: 3. Setup .env.local from .env.example
:: ---------------------------------------------------------
if not exist ".env.local" (
    if exist ".env.example" (
        echo [*] Creating .env.local from .env.example...
        copy ".env.example" ".env.local" >nul
        echo [+] .env.local created! Remember to fill in your environment variables if needed.
    ) else (
        echo [!] Warning: .env.example not found. Skipping .env.local creation.
    )
) else (
    echo [i] .env.local already exists. Skipping copy to preserve your existing config.
)

:: ---------------------------------------------------------
:: 4. Install dependencies (Generates/updates pnpm-lock.yaml)
:: ---------------------------------------------------------
echo.
echo [*] Running pnpm install...
call pnpm install
if %errorlevel% neq 0 (
    echo [X] pnpm install failed! Check the errors above.
    pause
    exit /b 1
)

:: ---------------------------------------------------------
:: 5. Start Development Server
:: ---------------------------------------------------------
echo.
echo [*] Starting dev server (pnpm dev)...
call pnpm dev
pause
