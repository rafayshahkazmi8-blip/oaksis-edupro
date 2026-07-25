Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead('referenece.zip')
$cssEntries = $zip.Entries | Where-Object { $_.FullName -like '*.css' }
foreach ($e in $cssEntries) {
    Write-Host $e.FullName
}
$zip.Dispose()
