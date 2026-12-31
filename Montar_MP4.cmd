@echo off
setlocal DisableDelayedExpansion
title Massacote Tube - Ray Gunn V3 em Full HD a 60 fps
pushd "%~dp0" || exit /b 1
set "filme=Ray_Gunn_V3_Completa_1080p60.mp4"
set "temporario=%filme%.%RANDOM%.tmp"
if exist "%filme%" goto verificar
if exist "%temporario%" goto falha
for %%I in (Video_01.bin Video_02.bin Video_03.bin Video_04.bin Video_05.bin Video_06.bin Video_07.bin Video_08.bin Video_09.bin Video_10.bin Video_11.bin Video_12.bin Video_13.bin Video_14.bin Video_15.bin) do if not exist "%%I" goto faltando
echo Montando o video na mesma pasta...
copy /b "Video_01.bin"+"Video_02.bin"+"Video_03.bin"+"Video_04.bin"+"Video_05.bin"+"Video_06.bin"+"Video_07.bin"+"Video_08.bin"+"Video_09.bin"+"Video_10.bin"+"Video_11.bin"+"Video_12.bin"+"Video_13.bin"+"Video_14.bin"+"Video_15.bin" "%temporario%" >nul
if errorlevel 1 goto falha
powershell.exe -NoLogo -NoProfile -NonInteractive -Command "if ((Get-FileHash -LiteralPath $env:temporario -Algorithm SHA256 -ErrorAction Stop).Hash -ne '355e8e9f916ad0de4e14a07e256891f8ee634c6a69b40076c33f5b163522d0d3') {exit 1}"
if errorlevel 1 goto falha
ren "%temporario%" "%filme%"
if errorlevel 1 goto falha
goto pronto
:verificar
powershell.exe -NoLogo -NoProfile -NonInteractive -Command "if ((Get-FileHash -LiteralPath $env:filme -Algorithm SHA256 -ErrorAction Stop).Hash -ne '355e8e9f916ad0de4e14a07e256891f8ee634c6a69b40076c33f5b163522d0d3') {exit 1}"
if errorlevel 1 goto falha
:pronto
echo MP4 verificado. Abra %filme% nesta pasta.
popd
if /i not "%~1"=="automatico" pause
exit /b 0
:faltando
echo Extraia o ZIP inteiro. Falta uma parte do video.
goto sair
:falha
echo Nao foi possivel montar ou conferir o MP4. Confira o espaco livre e o ZIP.
echo Se ja havia outro MP4 com o mesmo nome, mova-o antes de tentar de novo.
:sair
popd
pause
exit /b 1
