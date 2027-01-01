<#
.SYNOPSIS
  Install Agent Reach for Antigravity on Windows PowerShell.
.DESCRIPTION
  Copies the native Antigravity plugin (SKILL.md, references, helper script,
  rules, logo, templates, and MIT attribution files) from
  Panniantong/Agent-Reach into ~/.gemini/config/plugins/agent-reach-antigravity.
.PARAMETER WithCli
  Also install the official Agent Reach CLI via `uv` from the official GitHub
  Release zip (NEVER PyPI) and run `agent-reach setup`.
.PARAMETER Workspace
  Install into the current workspace (.agents/plugins/agent-reach-antigravity).
.PARAMETER Force
  Overwrite an existing installation directory.
#>
param(
  [switch]$WithCli,
  [switch]$Workspace,
  [switch]$Force
)

$ErrorActionPreference = 'Stop'
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$NodeArgs = @((Join-Path $ScriptDir 'install.mjs'))
if ($WithCli) { $NodeArgs += '--with-cli' }
if ($Workspace) { $NodeArgs += '--workspace' }
if ($Force) { $NodeArgs += '--force' }

if (Get-Command node -ErrorAction SilentlyContinue) {
  & node @NodeArgs
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  exit 0
}

# Fallback if Node.js is not installed: copy plugin files directly
$RepoRoot = Resolve-Path (Join-Path $ScriptDir '..')
$Target = if ($Workspace) {
  Join-Path (Get-Location) '.agents\plugins\agent-reach-antigravity'
} else {
  Join-Path $env:USERPROFILE '.gemini\config\plugins\agent-reach-antigravity'
}

if ((Test-Path $Target) -and -not $Force) {
  throw "Destination already exists: $Target. Re-run with -Force to replace it."
}
if (Test-Path $Target) { Remove-Item -Recurse -Force $Target }
New-Item -ItemType Directory -Force -Path $Target | Out-Null

$Items = @(
  'plugin.json', 'README.md', 'CREDITS.md', 'LICENSE', 'NOTICE',
  'mcp_config.json.example', 'assets', 'rules', 'skills', 'docs'
)
foreach ($Item in $Items) {
  Copy-Item (Join-Path $RepoRoot $Item) (Join-Path $Target $Item) -Recurse -Force
}

Write-Host "Installed Agent Reach for Antigravity to: $Target" -ForegroundColor Green
Write-Host "Credits: Neo Reid (@iamneopan / Panniantong) - https://github.com/Panniantong/Agent-Reach"
if ($WithCli) {
  if (-not (Get-Command uv -ErrorAction SilentlyContinue)) {
    throw "uv is not installed. Run: powershell -ExecutionPolicy ByPass -c `"irm https://astral.sh/uv/install.ps1 | iex`""
  }
  & uv tool install --force https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  & agent-reach setup
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}
