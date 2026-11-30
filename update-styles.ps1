$ErrorActionPreference = "Stop"

$root = $PSScriptRoot
$utf8 = [System.Text.UTF8Encoding]::new($false)

$styles = @(
    "fonts.css",
    "compatibility.css",
    "tokens.css",
    "base.css",
    "utilities.css",
    "layouts.css",
    "components.css"
)

$combined = foreach ($style in $styles) {

    $path = Join-Path "$root\styles" $style

    if (-not (Test-Path $path)) {
        throw "Missing stylesheet: $style"
    }

    "/* ===== $style ===== */"
    [System.IO.File]::ReadAllText($path)
    ""
}

[System.IO.File]::WriteAllText(
    "$root\styles\global.css",
    ($combined -join "`n"),
    $utf8
)

Write-Host "Global stylesheet updated." -ForegroundColor Green