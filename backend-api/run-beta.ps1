$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$rootDir = Split-Path $PSScriptRoot -Parent
$envFile = Join-Path $rootDir ".env"

if (-not (Test-Path $envFile)) {
    throw "Fichier .env introuvable à la racine. Copie .env.example vers .env puis renseigne la connexion PostgreSQL Supabase."
}

# Nettoie uniquement l'environnement du processus courant afin qu'une ancienne
# variable Windows ne puisse pas écraser la configuration de la bêta.
$managedVariables = @(
    "SPRING_PROFILES_ACTIVE",
    "SPRING_CONFIG_LOCATION",
    "SPRING_CONFIG_ADDITIONAL_LOCATION",
    "SPRING_APPLICATION_JSON",
    "SPRING_DATASOURCE_URL",
    "SPRING_DATASOURCE_USERNAME",
    "SPRING_DATASOURCE_PASSWORD",
    "SPRING_DATASOURCE_DRIVER_CLASS_NAME",
    "SPRING_DATASOURCE_HIKARI_MAXIMUM_POOL_SIZE",
    "SPRING_DATASOURCE_HIKARI_MINIMUM_IDLE",
    "SPRING_FLYWAY_ENABLED",
    "SPRING_JPA_HIBERNATE_DDL_AUTO",
    "SPRING_H2_CONSOLE_ENABLED",
    "SERVER_PORT",
    "DATABASE_URL",
    "DATABASE_USER",
    "DATABASE_PASSWORD",
    "PORT",
    "CORS_ALLOWED_ORIGINS",
    "APP_PUBLIC_URL",
    "AUTH_COOKIE_SECURE",
    "AUTH_COOKIE_SAME_SITE",
    "AUTH_COOKIE_MAX_AGE_DAYS",
    "SMTP_HOST",
    "SMTP_PORT",
    "SMTP_USERNAME",
    "SMTP_PASSWORD",
    "MAIL_FROM",
    "SUPABASE_URL",
    "SUPABASE_PUBLISHABLE_KEY",
    "SUPABASE_SECRET_KEY",
    "SUPABASE_JWKS_URL"
)

foreach ($name in $managedVariables) {
    [Environment]::SetEnvironmentVariable($name, $null, "Process")
}

$allowedVariables = @(
    "DATABASE_URL",
    "DATABASE_USER",
    "DATABASE_PASSWORD",
    "PORT",
    "CORS_ALLOWED_ORIGINS",
    "APP_PUBLIC_URL",
    "AUTH_COOKIE_SECURE",
    "AUTH_COOKIE_SAME_SITE",
    "AUTH_COOKIE_MAX_AGE_DAYS",
    "SMTP_HOST",
    "SMTP_PORT",
    "SMTP_USERNAME",
    "SMTP_PASSWORD",
    "MAIL_FROM",
    "ACHABITATION_API_BASE_URL"
)

$betaVariables = @(
    "DATABASE_URL",
    "DATABASE_USER",
    "DATABASE_PASSWORD",
    "PORT",
    "AUTH_COOKIE_SECURE",
    "AUTH_COOKIE_SAME_SITE",
    "AUTH_COOKIE_MAX_AGE_DAYS"
)

$lineNumber = 0
Get-Content -LiteralPath $envFile | ForEach-Object {
    $lineNumber++
    $line = $_.Trim()
    if (-not $line -or $line.StartsWith("#")) {
        return
    }

    $parts = $line.Split("=", 2)
    if ($parts.Count -ne 2) {
        throw "Ligne $lineNumber invalide dans .env : format attendu NOM=VALEUR."
    }

    $name = $parts[0].Trim()
    $value = $parts[1].Trim()

    if ($allowedVariables -notcontains $name) {
        throw "Variable inconnue '$name' dans .env (ligne $lineNumber). Corrige le nom ou retire la ligne."
    }

    if ($value.Length -ge 2 -and
        (($value.StartsWith('"') -and $value.EndsWith('"')) -or
         ($value.StartsWith("'") -and $value.EndsWith("'")))) {
        $value = $value.Substring(1, $value.Length - 2)
    }

    if ($betaVariables -contains $name) {
        [Environment]::SetEnvironmentVariable($name, $value, "Process")
    }
}

foreach ($required in @("DATABASE_URL", "DATABASE_USER", "DATABASE_PASSWORD")) {
    $value = [Environment]::GetEnvironmentVariable($required, "Process")
    if ([string]::IsNullOrWhiteSpace($value) -or $value -match "REMPLACER|HOST_POOLER|REFERENCE_PROJET|^HOST$|/DATABASE(?:[?;]|$)") {
        throw "La variable $required doit être renseignée avec une vraie valeur dans .env."
    }
}

$databaseUrl = $env:DATABASE_URL
if ($databaseUrl -notmatch '^jdbc:postgresql://') {
    throw "DATABASE_URL doit commencer par jdbc:postgresql://"
}
if ($databaseUrl -match '^jdbc:postgresql://[^/]+@') {
    throw "DATABASE_URL ne doit contenir ni utilisateur ni mot de passe. Utilise DATABASE_USER et DATABASE_PASSWORD séparément."
}

if ($env:AUTH_COOKIE_SAME_SITE -and $env:AUTH_COOKIE_SAME_SITE -notin @("Strict", "Lax", "None")) {
    throw "AUTH_COOKIE_SAME_SITE doit valoir Strict, Lax ou None."
}
if ($env:AUTH_COOKIE_SAME_SITE -eq "None" -and $env:AUTH_COOKIE_SECURE -ne "true") {
    throw "AUTH_COOKIE_SECURE doit valoir true lorsque AUTH_COOKIE_SAME_SITE=None."
}

$env:SPRING_PROFILES_ACTIVE = "beta"

$databaseHost = $databaseUrl -replace '^jdbc:postgresql://', '' -replace '[:/].*$', ''
Write-Host "[BETA] Configuration chargée depuis .env"
Write-Host "[BETA] Profil Spring : beta"
Write-Host "[BETA] PostgreSQL : $databaseHost (mot de passe masqué)"
$betaPort = if ($env:PORT) { $env:PORT } else { "8080" }
Write-Host "[BETA] Port : $betaPort"

& .\mvnw.cmd spring-boot:run
exit $LASTEXITCODE
