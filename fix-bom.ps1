# Fix BOM issues in all project files
$files = @(
    "package.json",
    "postcss.config.js",
    "tailwind.config.js",
    "vite.config.js",
    "index.html",
    "src/App.jsx",
    "src/index.css",
    "src/main.jsx"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        [System.IO.File]::WriteAllText((Resolve-Path $file), $content, (New-Object System.Text.UTF8Encoding $false))
        Write-Host "Fixed: $file" -ForegroundColor Green
    }
}

Write-Host "`nAll files fixed! Now commit and push:" -ForegroundColor Blue
Write-Host "  git add ." -ForegroundColor Yellow
Write-Host "  git commit -m 'Fix BOM encoding issues'" -ForegroundColor Yellow
Write-Host "  git push" -ForegroundColor Yellow