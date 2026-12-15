@echo off
setlocal DisableDelayedExpansion
title Massacote Tube - Montar video 024
pushd "%~dp0" || exit /b 1
set "filme=Lado_Proibido_dos_Animadores_Massacote_Tube.mp4"
if exist "%filme%" goto verificar
for %%I in (01 02 03 04) do if not exist "Video_%%I.bin" goto faltando
echo Montando o MP4 em Full HD...
copy /b "Video_01.bin"+"Video_02.bin"+"Video_03.bin"+"Video_04.bin" "%filme%" >nul
if errorlevel 1 goto falha
:verificar
powershell.exe -NoLogo -NoProfile -NonInteractive -Command "if ((Get-FileHash -LiteralPath $env:filme -Algorithm SHA256).Hash -ne '5c28492ac6ffb079c95e9987cbdb1ccb3c4340c4753ec73056f57ae40b5bce44') {exit 1}"
if errorlevel 1 goto falha
echo MP4 verificado. O video esta na mesma pasta deste comando.
popd
pause
exit /b 0
:faltando
echo Extraia o ZIP inteiro antes de montar o video. Falta um arquivo .bin.
goto sair
:falha
echo Nao foi possivel verificar o video. Confira o espaco livre, o ZIP e se ja existe um MP4 diferente nesta pasta.
:sair
popd
pause
exit /b 1
