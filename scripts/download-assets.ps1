$ErrorActionPreference = "Stop"
$dir = "public/media"
New-Item -ItemType Directory -Force -Path $dir | Out-Null

$assets = @{
  "logo.svg"           = "https://www.datocms-assets.com/111198/1700574561-novobudowa_logo.svg"
  "gradient.webp"      = "https://www.datocms-assets.com/111198/1756984471-gradient_www_novobudowa_eksport-x2.webp"
  "about.webp"         = "https://www.datocms-assets.com/111198/1752570851-glowna_01.webp"
  "management.webp"    = "https://www.datocms-assets.com/111198/1752576956-glowna_02.webp"
  "project-ser.webp"   = "https://www.datocms-assets.com/111198/1753187374-ser_cover.webp"
  "project-mat.webp"   = "https://www.datocms-assets.com/111198/1753187149-mat_cover.webp"
  "project-phili.webp" = "https://www.datocms-assets.com/111198/1753187194-phili_cover.webp"
  "project-ls.webp"    = "https://www.datocms-assets.com/111198/1753186991-ls_cover.webp"
  "opinion.jpg"        = "https://www.datocms-assets.com/111198/1754583562-01-1.jpg"
  "architect.svg"      = "https://www.datocms-assets.com/111198/1704376223-ilustracja_strefa_architekta.svg"
  "architect-dark.svg" = "https://www.datocms-assets.com/111198/1708345220-ilustracja_strefa_architekta_eksport_dark-theme.svg"
  "icon-all.svg"       = "https://www.datocms-assets.com/111198/1701787674-icon_all_windows-v01.svg"
  "icon-sliding.svg"   = "https://www.datocms-assets.com/111198/1747315137-icon_sliding-window_test-matt.svg"
  "icon-invisible.svg" = "https://www.datocms-assets.com/111198/1747309317-icon_thin-frame-windows.svg"
  "icon-picture.svg"   = "https://www.datocms-assets.com/111198/1747309317-icon_picture-window.svg"
  "icon-thin.svg"      = "https://www.datocms-assets.com/111198/1703157930-icon_thin-frame-windows_1.svg"
  "icon-facade.svg"    = "https://www.datocms-assets.com/111198/1747309317-icon_facade_windows.svg"
  "icon-frameless.svg" = "https://www.datocms-assets.com/111198/1747309317-icon_frameless-windows.svg"
  "icon-winter.svg"    = "https://www.datocms-assets.com/111198/1747309317-icon_winter-gardens.svg"
  "icon-roof.svg"      = "https://www.datocms-assets.com/111198/1747309317-icon_glazing-in-roof.svg"
  "icon-blinds.svg"    = "https://www.datocms-assets.com/111198/1747309317-icon_external-blinds.svg"
  "icon-sashes.svg"    = "https://www.datocms-assets.com/111198/1700725160-niewidoczne-skrzydla.svg"
  "instagram.svg"      = "https://www.datocms-assets.com/111198/1701350340-ikonka_instagram.svg"
  "facebook.svg"       = "https://www.datocms-assets.com/111198/1701350351-ikonka_facebook.svg"
  "youtube.svg"        = "https://www.datocms-assets.com/111198/1701350360-ikonka_yt.svg"
}

foreach ($name in $assets.Keys) {
  $url = $assets[$name]
  $out = Join-Path $dir $name
  if (-not (Test-Path $out)) {
    Invoke-WebRequest -Uri $url -OutFile $out -UseBasicParsing
    Write-Host "downloaded $name"
  }
}

$videos = @{
  "ser.mp4"   = "https://novobudowa.pl/videos/realizations/small/SER_HOVER_VIDEO.mp4"
  "mat.mp4"   = "https://novobudowa.pl/videos/realizations/small/MAT_HOVER_VIDEO.mp4"
  "phili.mp4" = "https://novobudowa.pl/videos/realizations/small/PHILI_HOVER_VIDEO.mp4"
  "ls.mp4"    = "https://novobudowa.pl/videos/realizations/small/LS_HOVER_VIDEO.mp4"
}
foreach ($name in $videos.Keys) {
  $out = Join-Path $dir $name
  if (-not (Test-Path $out)) {
    Invoke-WebRequest -Uri $videos[$name] -OutFile $out -UseBasicParsing
    Write-Host "downloaded $name"
  }
}

Get-ChildItem $dir | Select-Object Name, @{N='KB';E={[math]::Round($_.Length/1KB)}} | Format-Table -AutoSize
