Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead('referenece.zip')
$entry = $zip.Entries | Where-Object { $_.FullName -eq 'edupro/src/app/globals.css' } | Select-Object -First 1
if ($entry) {
    $stream = $entry.Open()
    $reader = New-Object System.IO.StreamReader($stream)
    $content = $reader.ReadToEnd()
    $reader.Dispose()
    $stream.Dispose()
    $content | Out-File -FilePath 'scratch\reference_globals.css' -Encoding utf8
    Write-Host "Extracted globals.css from zip"
} else {
    Write-Host "Not found"
}
$zip.Dispose()
