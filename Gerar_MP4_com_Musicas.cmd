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
powershell.exe -NoLogo -NoProfile -Command "try { $ErrorActionPreference = 'Stop'; $ProgressPreference = 'SilentlyContinue'; $root = [IO.Path]::GetFullPath($env:PASTA_RAY); $video = 'Ray_Gunn_V3_Completa_1080p60.mp4'; $film = Join-Path $root $video; if ($env:VIDEO_RAY) {$film=$env:VIDEO_RAY}; if (![IO.File]::Exists($film)) {throw 'Falta o MP4 base da V3. Coloque o MP4 ou todas as partes na pasta extraida.'}; if ((Get-FileHash -LiteralPath $film -Algorithm SHA256).Hash -ne '355e8e9f916ad0de4e14a07e256891f8ee634c6a69b40076c33f5b163522d0d3') {throw 'Esta copia do video nao corresponde a V3. Use o MP4 original do ZIP.'}; $tracks = [IO.File]::ReadAllText((Join-Path $root 'faixas.json')) | ConvertFrom-Json; if ($tracks.Count -ne 18) {throw 'Confira o arquivo faixas.json.'}; $paths = @{}; $missing = @(); foreach ($t in $tracks) { if ($paths.ContainsKey($t.caminho)) {continue}; if ($t.nome -notmatch '^[^\\/:*]+\.mp3$' -or $t.caminho -notlike 'C:/MASSACOTE/*' -or $t.caminho.Contains('..')) {throw 'Referencia de musica invalida.'}; $local = Join-Path (Join-Path $root 'midias') $t.nome; $src = $t.caminho; if ([IO.File]::Exists($local)) {$src=$local}; if (![IO.File]::Exists($src)) {$missing+=$t.nome}; $paths[$t.caminho]=$src.Replace([char]92,[char]47); }; if ($paths.Count -ne 17) {throw 'A lista de midias nao corresponde ao projeto.'}; Add-Type -AssemblyName System.IO.Compression; Add-Type -AssemblyName System.IO.Compression.FileSystem; if ($missing.Count) { $missing | ForEach-Object {Write-Host ('Falta '+$_)}; throw 'Coloque os MP3 listados na subpasta midias ou restaure os caminhos salvos no seu Filmora.'; }; $new=Join-Path $root 'Ray_Gunn_V3_Com_Musicas_1080p60.mp4'; if ([IO.File]::Exists($new)) {throw 'A versao com musicas ja existe nesta pasta. Mova-a antes de repetir.'}; $ff=(Get-Command ffmpeg -CommandType Application -ErrorAction SilentlyContinue|Select-Object -First 1).Source; $dir=Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString('N')); [IO.Directory]::CreateDirectory($dir) | Out-Null; try { if (!$ff){ $yes=Read-Host 'Baixar FFmpeg 7.1 x64 temporario do pacote imageio-ffmpeg no PyPI (31 MB)? Digite S para aceitar'; if ($yes -ne 's'){throw 'Instale o FFmpeg ou use a opcao do Filmora.'}; [Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; $zip=Join-Path $dir 'ffmpeg.zip'; (New-Object Net.WebClient).DownloadFile('https://files.pythonhosted.org/packages/2c/c6/fa760e12a2483469e2bf5058c5faff664acf66cadb4df2ad6205b016a73d/imageio_ffmpeg-0.6.0-py3-none-win_amd64.whl',$zip); if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -ne '02fa47c83703c37df6bfe4896aab339013f62bf02c5ebf2dce6da56af04ffc0a'){throw 'Download invalido.'}; $ff=Join-Path $dir 'ffmpeg.exe'; $z=[IO.Compression.ZipFile]::OpenRead($zip); try {[IO.Compression.ZipFileExtensions]::ExtractToFile($z.GetEntry('imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v7.1.exe'),$ff)} finally {$z.Dispose()}; if ((Get-FileHash -LiteralPath $ff -Algorithm SHA256).Hash -ne '2ce797a0f88d7f067180338fb227f7b1928ea727bd9a4d7a1d022f7c52af71a3'){throw 'Download invalido.'}; }; $aa=@('-nostdin','-v','error','-stats','-xerror','-n','-i',$film); foreach ($t in $tracks){$aa+=@('-i',$paths[$t.caminho])}; $mix=Join-Path $root 'mix.flt'; if ((Get-FileHash -LiteralPath $mix -Algorithm SHA256).Hash -ne '3d8b7e5902b2798dc1914de45c3fcc1113d1f7b78a7aeb36b51e34987290418b') {throw 'O arquivo de mixagem foi alterado.'}; $partial=Join-Path $root ([Guid]::NewGuid().ToString()+'.mp4'); $aa+=@('-filter_complex_script',$mix,'-map','0:v:0','-map','[out]','-c:v','copy','-c:a','aac','-ar','48000','-b:a','320k','-movie_timescale','48000','-video_track_timescale','90000','-movflags','+faststart','-metadata:s:a:0','language=por',$partial); Write-Host 'Aplicando os 18 trechos da trilha...'; & $ff @aa; if ($LASTEXITCODE -ne 0){throw 'Erro na mixagem. Confira espaco livre e arquivos MP3.'}; [IO.File]::Move($partial,$new); Write-Host 'Video gravado em'; Write-Host $new; } finally {Remove-Item -LiteralPath $dir -Recurse -Force}; } catch { Write-Host $_.Exception.Message; exit 1 }"
if errorlevel 1 (
pause
exit /b 1
)
pause
exit /b 0
