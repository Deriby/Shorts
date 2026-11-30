@echo off
setlocal DisableDelayedExpansion
set "MASSACOTE_MP4_ROOT=%~dp0"
powershell.exe -NoLogo -NoProfile -NonInteractive -Command "$ErrorActionPreference = 'Stop'; $dir = $env:MASSACOTE_MP4_ROOT; $file = Join-Path $dir 'Enfeiticadas_Dery_Vivo_16x9.mp4'; $temp = $file + '.part'; $names = @('Video_01.bin','Video_02.bin','Video_03.bin','Video_04.bin'); if (!(Test-Path -LiteralPath $file)) { $output = [IO.File]::Create($temp); try { foreach ($name in $names) { $inputFile = [IO.File]::OpenRead((Join-Path $dir $name)); try { $inputFile.CopyTo($output) } finally { $inputFile.Dispose() } } } finally { $output.Dispose() }; if ((Get-FileHash -Algorithm SHA256 -LiteralPath $temp).Hash.ToLower() -ne '93ac60ecc0fd28c1771493f7a69556b706a87957f3a7854ccced6a265269a77f') { throw 'Os arquivos do video nao correspondem ao pacote. Extraia o ZIP inteiro.' }; [IO.File]::Move($temp, $file) }; if ($env:MASSACOTE_MP4_VERIFICAR -ne '1') { Start-Process -FilePath $file }"
if errorlevel 1 pause
