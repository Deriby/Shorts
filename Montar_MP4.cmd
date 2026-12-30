@echo off
setlocal DisableDelayedExpansion
title Massacote Tube - Montar video 029
pushd "%~dp0" || exit /b 1
set "filme=Ray_Gunn_Massacote_Tube_V2.mp4"
if exist "%filme%" goto verificar
for %%I in (01 02 03 04 05 06 07 08) do if not exist "Video_%%I.bin" goto faltando
echo Montando o MP4 em Full HD...
copy /b "Video_01.bin"+"Video_02.bin"+"Video_03.bin"+"Video_04.bin"+"Video_05.bin"+"Video_06.bin"+"Video_07.bin"+"Video_08.bin" "%filme%" >nul
if errorlevel 1 goto falha
:verificar
powershell.exe -NoLogo -NoProfile -NonInteractive -Command "if ((Get-FileHash -LiteralPath $env:filme -Algorithm SHA256).Hash -ne 'c85d60a78ddc6b4a8a631a6158e6adb42f2fcaae4fd9434059a9ed7d54508133') {exit 1}"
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
