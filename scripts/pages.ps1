$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot/..
$PreviousBasePath = $env:NEXT_PUBLIC_BASE_PATH
try {
  $env:NEXT_PUBLIC_BASE_PATH = '/gandom-gold'
  npm.cmd run build
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally {
  $env:NEXT_PUBLIC_BASE_PATH = $PreviousBasePath
}