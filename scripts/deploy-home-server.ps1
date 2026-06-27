param(
    [string]$ConfigPath = "home-server.config.json"
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $ConfigPath)) {
    throw "Missing $ConfigPath. Copy home-server.config.example.json to home-server.config.json and fill it in."
}

$config = Get-Content $ConfigPath -Raw | ConvertFrom-Json

if (-not $config.host -or -not $config.username -or -not $config.remotePath) {
    throw "host, username, and remotePath are required in $ConfigPath."
}

$sshTarget = "$($config.username)@$($config.host)"
$port = if ($config.port) { [string]$config.port } else { "22" }
$archive = Join-Path $env:TEMP "lang-deploy.tar.gz"

$sshArgs = @("-p", $port)
$scpArgs = @("-P", $port)

if ($config.sshKeyPath) {
    $sshArgs += @("-i", $config.sshKeyPath)
    $scpArgs += @("-i", $config.sshKeyPath)
} elseif ($config.password) {
    Write-Host "Password is present in config. OpenSSH may still prompt interactively unless your system has password automation configured."
}

if (Test-Path $archive) {
    Remove-Item -LiteralPath $archive -Force
}

tar `
    --exclude=".git" `
    --exclude="node_modules" `
    --exclude="home-server.config.json" `
    -czf $archive .

ssh @sshArgs $sshTarget "mkdir -p '$($config.remotePath)'"
scp @scpArgs $archive "${sshTarget}:$($config.remotePath)/lang-deploy.tar.gz"
ssh @sshArgs $sshTarget "cd '$($config.remotePath)' && tar -xzf lang-deploy.tar.gz && rm lang-deploy.tar.gz && npm ci --omit=dev && (command -v pm2 >/dev/null 2>&1 && pm2 start server.js --name lang --update-env || (pkill -f 'node server.js' || true; nohup node server.js > app.log 2>&1 &))"

Write-Host "Deployment complete. App should be available on port $($config.appPort)."
