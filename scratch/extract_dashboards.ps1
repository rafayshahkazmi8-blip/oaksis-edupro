Add-Type -AssemblyName System.IO.Compression.FileSystem
$zipFile = "referenece.zip"
$extractPath = "scratch\reference_dashboards"

if (-not (Test-Path $extractPath)) {
    New-Item -ItemType Directory -Path $extractPath | Out-Null
}

$zip = [System.IO.Compression.ZipFile]::OpenRead($zipFile)
foreach ($entry in $zip.Entries) {
    # Match dashboard related paths: src/app/student, src/app/teacher, src/app/admin, src/components/ui
    if ($entry.FullName -match "^(edupro[\\/])?src[\\/]app[\\/](student|teacher|admin)[\\/]" -or $entry.FullName -match "^(edupro[\\/])?src[\\/]components[\\/]") {
        $destinationPath = Join-Path $extractPath $entry.FullName
        $destinationDir = Split-Path $destinationPath -Parent
        
        if (-not (Test-Path $destinationDir)) {
            New-Item -ItemType Directory -Path $destinationDir | Out-Null
        }
        
        # If it's not a directory
        if ($entry.Name -ne "") {
            [System.IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $destinationPath, $true)
            Write-Host "Extracted: $($entry.FullName)"
        }
    }
}
$zip.Dispose()
Write-Host "Done extracting dashboard files."
