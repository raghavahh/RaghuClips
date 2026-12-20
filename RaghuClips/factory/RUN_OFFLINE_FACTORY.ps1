# RaghuClips 3.5-Month (100-Episode) 100% OFFLINE & FREE 1080p Factory Runner
# Safe to stop & restart anytime — automatically skips already-rendered MP4s!
# After all 100 voices are pre-synthesized, this runs with ZERO internet and ZERO paid AI!
param(
    [int]$Start = 7,
    [int]$End = 106
)

Write-Host "==========================================================" -ForegroundColor Yellow
Write-Host "  RAGHU CLIPS — 100% OFFLINE 1080p TELUGU 3D FACTORY" -ForegroundColor Cyan
Write-Host "  Rendering Ep #$Start to #$End + 8-Min Long-Form Vols" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Yellow

python -u "C:\PROJECTS\SHORTS PAGE\RaghuClips\factory\run_factory.py" --start $Start --end $End --render-only --compile-longforms
