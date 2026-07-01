# One-time migration: imageassets/ -> public/assets/ (39 files)
$ErrorActionPreference = 'Stop'
if (-not (Test-Path 'imageassets')) { throw 'Run from project root — imageassets/ not found' }

@('logo','hero','mockups','logos','badges','social','cta') | ForEach-Object {
  New-Item -ItemType Directory -Force -Path "public/assets/$_" | Out-Null
}

$moves = @{
  'companylogo.svg' = 'public/assets/logo/companylogo.svg'
  'livecoaching.png' = 'public/assets/hero/live-coaching.png'
  'smarthiring.png' = 'public/assets/hero/smart-hiring.png'
  'scheduling.png' = 'public/assets/hero/scheduling.png'
  'laptopmockup.png' = 'public/assets/mockups/laptop-mockup.png'
  'mobileleft.png' = 'public/assets/mockups/mobile-left.png'
  'mobilecenter.png' = 'public/assets/mockups/mobile-center.png'
  'mobile right.png' = 'public/assets/mockups/mobile-right.png'
  '3phonesmockup.png' = 'public/assets/mockups/phones-composite.png'
  'dashboardmain.png' = 'public/assets/mockups/dashboard-main.png'
  'bigdb.png' = 'public/assets/mockups/dashboard-attendance.png'
  'bigdbleft1.png' = 'public/assets/mockups/dashboard-float-left-1.png'
  'bigdbleft2.png' = 'public/assets/mockups/dashboard-float-left-2.png'
  'bigdbright1.png' = 'public/assets/mockups/dashboard-float-right-1.png'
  'bigdbright2.png' = 'public/assets/mockups/dashboard-float-right-2.png'
  'dashboardcomponent.png' = 'public/assets/mockups/dashboard-component-1.png'
  'dashboardcomponent2.png' = 'public/assets/mockups/dashboard-component-2.png'
  'dashboardcomponent3.png' = 'public/assets/mockups/dashboard-component-3.png'
  'appstore.png' = 'public/assets/badges/app-store.png'
  'google.png' = 'public/assets/badges/google-play.png'
  'ctacurvededge.png' = 'public/assets/cta/cta-curved-edge.png'
  'instalogo.svg' = 'public/assets/social/instagram.svg'
  'facebooklogo.svg' = 'public/assets/social/facebook.svg'
  'linekdinlogo.svg' = 'public/assets/social/linkedin.svg'
  'twitterxlogosv.svg' = 'public/assets/social/twitter-x.svg'
  'twitterxlogo.png' = 'public/assets/social/twitter-x.png'
  'ytlogo.svg' = 'public/assets/social/youtube.svg'
  'tiktoklogo.svg' = 'public/assets/social/tiktok.svg'
}
foreach ($k in $moves.Keys) { Move-Item "imageassets/$k" $moves[$k] -Force }
1..11 | ForEach-Object { Move-Item "imageassets/logo$_.svg" "public/assets/logos/logo$_.svg" -Force }

$count = (Get-ChildItem -Recurse 'public/assets' -File).Count
if ($count -ne 39) { throw "Expected 39 assets, got $count" }
Remove-Item -Recurse -Force 'imageassets'
Write-Host "OK: $count assets migrated, imageassets/ removed."
