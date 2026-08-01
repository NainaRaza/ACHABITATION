$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$envFile = Join-Path (Split-Path $PSScriptRoot -Parent) ".env.beta"
if (-not (Test-Path $envFile)) {
    throw "Fichier .env.beta introuvable à la racine. Copie .env.beta.example vers .env.beta et renseigne Supabase."
}

Get-Content $envFile | ForEach-Object {
    $line = $_.Trim()
    if (-not $line -or $line.StartsWith("#")) { return }
    $parts = $line.Split("=", 2)
    if ($parts.Count -ne 2) { return }
    [Environment]::SetEnvironmentVariable($parts[0].Trim(), $parts[1], "Process")
}

$env:SPRING_PROFILES_ACTIVE = "beta"
& .\mvnw.cmd spring-boot:run
exit $LASTEXITCODE
