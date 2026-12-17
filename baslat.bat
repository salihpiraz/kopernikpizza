@echo off
title Kopernik Pizza: Recep'in Mesaisi 3D
cd /d "%~dp0"

if not exist "node_modules" (
    echo Bagimliliklar yukleniyor...
    call npm install
    if errorlevel 1 (
        echo npm install sirasinda hata olustu!
        pause
        exit /b 1
    )
)

echo Oyun baslatiliyor... Tarayici otomatik acilacaktir.
call npm run dev -- --open
if errorlevel 1 (
    echo Sunucu baslatilirken hata olustu!
    pause
)
