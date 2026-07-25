$sourceBase = "scratch\reference_dashboards\edupro\src"
$destBase = "src"

# Copy student, teacher, admin apps
$apps = @("app\student", "app\teacher", "app\admin")
foreach ($app in $apps) {
    $srcPath = Join-Path $sourceBase $app
    $dstPath = Join-Path $destBase $app
    if (Test-Path $srcPath) {
        Write-Host "Copying $srcPath to $dstPath"
        Copy-Item -Path "$srcPath\*" -Destination $dstPath -Recurse -Force
    }
}

# Copy student components
$components = @("components\student")
foreach ($comp in $components) {
    $srcPath = Join-Path $sourceBase $comp
    $dstPath = Join-Path $destBase $comp
    if (Test-Path $srcPath) {
        Write-Host "Copying $srcPath to $dstPath"
        Copy-Item -Path "$srcPath\*" -Destination $dstPath -Recurse -Force
    }
}

Write-Host "Dashboard files replaced successfully."
