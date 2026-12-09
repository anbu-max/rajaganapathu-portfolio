param(
    [string]$SourceVideo = "Videos\shortflims\Soorai _ Tamil Drama Short Film 2025 _ @CinemaCalendar_1080p.mp4"
)

$ErrorActionPreference = "Stop"

New-Item -ItemType Directory -Force -Path "public\frames\desktop", "public\frames\mobile", "public\posters", "public\images" | Out-Null

Write-Host "Extracting 168 DESKTOP frames (1280x544 WebP)..." -ForegroundColor Cyan
ffmpeg -y -v error -ss 84.0 -t 2.5 -i $SourceVideo -vf "crop=1920:816:0:132,fps=24,scale=1280:-2" -c:v libwebp -quality 74 -start_number 1 "public\frames\desktop\frame_%04d.webp"
ffmpeg -y -v error -ss 221.0 -t 2.5 -i $SourceVideo -vf "crop=1920:816:0:132,fps=12,scale=1280:-2" -c:v libwebp -quality 74 -start_number 61 "public\frames\desktop\frame_%04d.webp"
ffmpeg -y -v error -ss 284.0 -t 2.5 -i $SourceVideo -vf "crop=1920:816:0:132,fps=12,scale=1280:-2" -c:v libwebp -quality 74 -start_number 91 "public\frames\desktop\frame_%04d.webp"
ffmpeg -y -v error -ss 459.0 -t 2.0 -i $SourceVideo -vf "crop=1920:816:0:132,fps=24,scale=1280:-2" -c:v libwebp -quality 74 -start_number 121 "public\frames\desktop\frame_%04d.webp"

Write-Host "Extracting 168 MOBILE frames (720x900 WebP)..." -ForegroundColor Cyan
ffmpeg -y -v error -ss 84.0 -t 2.5 -i $SourceVideo -vf "crop=652:816:540:132,fps=24,scale=720:900" -c:v libwebp -quality 62 -start_number 1 "public\frames\mobile\frame_%04d.webp"
ffmpeg -y -v error -ss 221.0 -t 2.5 -i $SourceVideo -vf "crop=652:816:634:132,fps=12,scale=720:900" -c:v libwebp -quality 62 -start_number 61 "public\frames\mobile\frame_%04d.webp"
ffmpeg -y -v error -ss 284.0 -t 2.5 -i $SourceVideo -vf "crop=652:816:634:132,fps=12,scale=720:900" -c:v libwebp -quality 62 -start_number 91 "public\frames\mobile\frame_%04d.webp"
ffmpeg -y -v error -ss 459.0 -t 2.0 -i $SourceVideo -vf "crop=652:816:420:132,fps=24,scale=720:900" -c:v libwebp -quality 62 -start_number 121 "public\frames\mobile\frame_%04d.webp"

Write-Host "Extracting poster & OG stills..." -ForegroundColor Cyan
ffmpeg -y -v error -ss 86.0 -i $SourceVideo -vf "crop=1920:816:0:132,scale=1280:-2" -frames:v 1 -c:v libwebp -quality 82 "public\posters\soorai-hero.webp"
ffmpeg -y -v error -ss 222.0 -i $SourceVideo -vf "crop=1920:816:0:132,scale=1280:-2" -frames:v 1 -c:v libwebp -quality 82 "public\posters\soorai-night.webp"
ffmpeg -y -v error -ss 460.0 -i $SourceVideo -vf "crop=1920:816:0:132,scale=1280:-2" -frames:v 1 -c:v libwebp -quality 84 "public\posters\soorai-dawn.webp"
Copy-Item "public\posters\soorai-dawn.webp" "public\og-soorai.webp" -Force

Write-Host "Optimizing director portraits & screening proof..." -ForegroundColor Cyan
ffmpeg -y -v error -i "Images\Director img\image copy 3.png" -c:v libwebp -quality 86 "public\images\hero-portrait.webp"
ffmpeg -y -v error -i "Images\Director img\image copy 4.png" -c:v libwebp -quality 86 "public\images\about-portrait.webp"
ffmpeg -y -v error -i "Images\acheviment screenshot.png" -vf "crop=440:585:0:45" -c:v libwebp -quality 84 "public\images\screening-proof.webp"

$dBytes = (Get-ChildItem "public\frames\desktop\*.webp" | Measure-Object -Property Length -Sum).Sum
$mBytes = (Get-ChildItem "public\frames\mobile\*.webp" | Measure-Object -Property Length -Sum).Sum
$dCount = (Get-ChildItem "public\frames\desktop\*.webp").Count
$mCount = (Get-ChildItem "public\frames\mobile\*.webp").Count

Write-Host ("Desktop: {0} frames, {1:N2} MB (budget < 8.00 MB)" -f $dCount, ($dBytes / 1MB)) -ForegroundColor Green
Write-Host ("Mobile:  {0} frames, {1:N2} MB (budget < 3.00 MB)" -f $mCount, ($mBytes / 1MB)) -ForegroundColor Green
