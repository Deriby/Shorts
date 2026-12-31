@echo off
setlocal DisableDelayedExpansion
set "PASTA_RAY=%~dp0"
set "VIDEO_RAY="
if not "%~1"=="" (
set "VIDEO_RAY=%~f1"
goto pronto
)
if not exist "%~dp0Ray_Gunn_V3_Completa_1080p60.mp4" (
if not exist "%~dp0Video_01.bin" (
echo Arraste o MP4 da V3 para este comando ou coloque-o nesta pasta.
pause
exit /b 1
)
call "%~dp0Montar_MP4.cmd" automatico
if errorlevel 1 exit /b 1
)
:pronto
powershell.exe -NoLogo -NoProfile -Command "try { $ErrorActionPreference = 'Stop'; $ProgressPreference = 'SilentlyContinue'; $root = [IO.Path]::GetFullPath($env:PASTA_RAY); $video = 'Ray_Gunn_V3_Completa_1080p60.mp4'; $film = Join-Path $root $video; if ($env:VIDEO_RAY) {$film=$env:VIDEO_RAY}; if (![IO.File]::Exists($film)) {throw 'Falta o MP4 base da V3. Coloque o MP4 ou todas as partes na pasta extraida.'}; if ((Get-FileHash -LiteralPath $film -Algorithm SHA256).Hash -ne '355e8e9f916ad0de4e14a07e256891f8ee634c6a69b40076c33f5b163522d0d3') {throw 'Esta copia do video nao corresponde a V3. Use o MP4 original do ZIP.'}; $tracks = [IO.File]::ReadAllText((Join-Path $root 'faixas.json')) | ConvertFrom-Json; if ($tracks.Count -ne 18) {throw 'Confira o arquivo faixas.json.'}; $paths = @{}; $missing = @(); foreach ($t in $tracks) { if ($paths.ContainsKey($t.caminho)) {continue}; if ($t.nome -notmatch '^[^\\/:*]+\.mp3$' -or $t.caminho -notlike 'C:/MASSACOTE/*' -or $t.caminho.Contains('..')) {throw 'Referencia de musica invalida.'}; $local = Join-Path (Join-Path $root 'midias') $t.nome; $src = $t.caminho; if ([IO.File]::Exists($local)) {$src=$local}; if (![IO.File]::Exists($src)) {$missing+=$t.nome}; $paths[$t.caminho]=$src.Replace([char]92,[char]47); }; if ($paths.Count -ne 17) {throw 'A lista de midias nao corresponde ao projeto.'}; Add-Type -AssemblyName System.IO.Compression; Add-Type -AssemblyName System.IO.Compression.FileSystem; $base=Join-Path $root 'Ray_Gunn_V3_Trilha_Filmora.wfp'; $name='Ray_Gunn_V3_Trilha_Local'; $target=Join-Path $root ($name+'.wfp'); if ($missing.Count) { Write-Host 'Localize as musicas abaixo quando o Filmora pedir ou coloque-as na subpasta midias.'; $missing | ForEach-Object {Write-Host $_}; }; if (![IO.File]::Exists($target)){ $stage=Join-Path $root ([Guid]::NewGuid().ToString()+'.tmp'); $paths['./'+$video]=$film.Replace([char]92,[char]47); $utf = New-Object System.Text.UTF8Encoding($false); $srcZip=[IO.Compression.ZipFile]::OpenRead($base); try { $result=[IO.Compression.ZipFile]::Open($stage,[IO.Compression.ZipArchiveMode]::Create); try { foreach ($ent in $srcZip.Entries) { $read=New-Object IO.StreamReader($ent.Open()); try {$body=$read.ReadToEnd()} finally {$read.Dispose()}; foreach ($key in $paths.Keys) { $value=$paths[$key]; if (!$value.StartsWith('/')) {$uri='file:/'+$value} else {$uri='file:'+$value}; $uriOld=if ($key.StartsWith('./')) {'file:'+$key} else {'file:/'+$key}; $body=$body.Replace((ConvertTo-Json -InputObject $uriOld -Compress),(ConvertTo-Json -InputObject $uri -Compress)).Replace((ConvertTo-Json -InputObject $key -Compress),(ConvertTo-Json -InputObject $value -Compress)); }; if ($ent.FullName.EndsWith('project_info.json')){ $guid=($body|ConvertFrom-Json).project_guid; $body=$body.Replace($guid,[Guid]::NewGuid().ToString('B').ToUpperInvariant()).Replace('./Ray_Gunn_V3_Trilha_Filmora.wfp',$target.Replace([char]92,[char]47)).Replace('Ray_Gunn_V3_Trilha_Filmora',$name); }; $z=$result.CreateEntry($ent.FullName,[IO.Compression.CompressionLevel]::NoCompression); $stream=$z.Open(); try {$bytes=$utf.GetBytes($body); $stream.Write($bytes,0,$bytes.Length)} finally {$stream.Dispose()}; }; } finally {$result.Dispose()}; } finally {$srcZip.Dispose()}; [IO.File]::Move($stage,$target); }; Write-Host $target; if ($env:TESTE_RAY -ne '1') {try {Start-Process -FilePath $target} catch {Write-Host 'Abra o projeto local no Filmora.'}}; } catch { Write-Host $_.Exception.Message; exit 1 }"
if errorlevel 1 (
pause
exit /b 1
)

exit /b 0
