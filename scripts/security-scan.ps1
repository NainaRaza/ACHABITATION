$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

function Fail($message) {
    Write-Error "[SECURITY] $message"
    exit 1
}

$trackedFiles = @(git ls-files)

Write-Host "[SECURITY] Vérification du fichier d'environnement unique..."
$invalidEnvFiles = $trackedFiles | Where-Object {
    $_ -match '(^|/)\.env($|\.)' -and $_ -ne '.env.example'
}
if ($invalidEnvFiles) {
    $invalidEnvFiles | ForEach-Object { Write-Host $_ }
    Fail "Seul .env.example peut être versionné. Les fichiers .env réels restent locaux."
}

Write-Host "[SECURITY] Vérification des artefacts locaux suivis par Git..."
$forbiddenPattern = '(^|/)(target|build|\.gradle|\.kotlin|node_modules|\.idea|data|playwright-report|test-results)/|(^|/)local\.properties$|\.log$|\.mv\.db$|\.trace\.db$|\.lock\.db$|(^|/)tatus$|(^|/)winget$'
$forbiddenFiles = $trackedFiles | Where-Object { $_ -match $forbiddenPattern }
if ($forbiddenFiles) {
    $forbiddenFiles | ForEach-Object { Write-Host $_ }
    Fail "Des fichiers générés, locaux ou sensibles sont suivis par Git."
}

Write-Host "[SECURITY] Vérification des traces d'infrastructure et secrets connus..."
$knownLeaks = @(git grep -naE 'sb_secret_[A-Za-z0-9_-]+|packages\.applied-caas|internal\.api\.openai\.org|jdbc:postgresql://[^/[:space:]]+:[^@[:space:]]+@' -- . ':(exclude)**/*.md' 2>$null)
if ($LASTEXITCODE -gt 1) {
    Fail "Impossible d'exécuter git grep."
}
if ($knownLeaks) {
    $knownLeaks | ForEach-Object { Write-Host $_ }
    Fail "Une clé, une URL interne ou des identifiants intégrés à une URL ont été détectés."
}

Write-Host "[SECURITY] Vérification des affectations de secrets évidentes..."
$suspected = @(git grep -naE '(password|passwd|secret|api[_-]?key|private[_-]?key)[[:space:]]*[:=][[:space:]]*[A-Za-z0-9_./+=-]{24,}' -- . ':(exclude)**/*.md' ':(exclude)**/*.patch' ':(exclude)frontend-web/package-lock.json' 2>$null)
if ($LASTEXITCODE -gt 1) {
    Fail "Impossible d'exécuter git grep."
}
$suspected = $suspected | Where-Object { $_ -notmatch 'CHANGE_ME|REMPLACER|example|placeholder|must be set|\$\{|passwordEncoder|password-reset|reset-token' }
if ($suspected) {
    $suspected | ForEach-Object { Write-Host $_ }
    Fail "Une valeur ressemblant à un secret est présente dans un fichier suivi."
}

Write-Host "[SECURITY] OK"
