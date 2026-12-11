param([int]$Port = 3177)
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if (-not (Test-Path -LiteralPath 'node_modules/.bin/next.cmd')) {
  npm.cmd ci
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}
npm.cmd run dev -- --hostname 127.0.0.1 --port $Port
exit $LASTEXITCODE