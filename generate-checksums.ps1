# Generate SHA256 checksums for release files
param(
    [string]$Version = "v2.0.0"
)

$releaseDir = "releases/$Version"

if (-not (Test-Path $releaseDir)) {
    Write-Error "Release directory not found: $releaseDir"
    exit 1
}

Write-Host "🔐 Generating SHA256 checksums for $Version..." -ForegroundColor Green

$checksumFile = "$releaseDir/SHA256SUMS.txt"
$files = Get-ChildItem $releaseDir -File | Where-Object { $_.Name -ne "SHA256SUMS.txt" -and $_.Name -ne "RELEASE_NOTES.md" }

if ($files.Count -eq 0) {
    Write-Error "No release files found in $releaseDir"
    exit 1
}

# Generate checksums
$checksums = @()
foreach ($file in $files) {
    Write-Host "Computing checksum for $($file.Name)..." -ForegroundColor Yellow
    $hash = Get-FileHash $file.FullName -Algorithm SHA256
    $checksums += "$($hash.Hash.ToLower())  $($file.Name)"
}

# Write to file
$checksums | Out-File -FilePath $checksumFile -Encoding UTF8

Write-Host "`n✅ Checksums generated successfully!" -ForegroundColor Green
Write-Host "📁 Checksum file: $checksumFile" -ForegroundColor Cyan

Write-Host "`n📋 SHA256 Checksums:" -ForegroundColor Yellow
Get-Content $checksumFile | ForEach-Object {
    Write-Host "   $_" -ForegroundColor White
}

Write-Host "`n💡 Users can verify downloads using:" -ForegroundColor Cyan
Write-Host "   certutil -hashfile <filename> SHA256" -ForegroundColor White