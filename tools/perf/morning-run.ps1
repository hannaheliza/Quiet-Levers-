# morning-run.ps1: runs the ql-morning-brief skill headless (Task Scheduler, 7:15 daily).
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File tools\perf\morning-run.ps1 [-NotionOnly]
#
# Uses the Claude Code CLI bundled with the VS Code extension (newest version installed).
# Only the tools listed below are allowed; anything else is refused in a headless run.
# The briefing goes to Notion (Quiet levers / Morning briefs). The dashboard's file datasets are not
# refreshed here: artifact writes need approval on every call, so that is done interactively.
# Output of the last run: outputs\briefings\last-run.txt. One line per run: outputs\briefings\run-log.txt.
param([switch]$NotionOnly)

$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
Set-Location $root
$dir = Join-Path $root 'outputs\briefings'
New-Item -ItemType Directory -Force $dir | Out-Null
$log = Join-Path $dir 'run-log.txt'

$ext = Get-ChildItem "$env:USERPROFILE\.vscode\extensions" -Directory -Filter 'anthropic.claude-code-*-win32-x64' -ErrorAction SilentlyContinue |
  Sort-Object { try { [version](($_.Name -replace '^anthropic\.claude-code-', '') -replace '-win32-x64$', '') } catch { [version]'0.0' } } -Descending |
  Select-Object -First 1
$claude = if ($ext) { Join-Path $ext.FullName 'resources\native-binary\claude.exe' } else { '' }
if (-not $claude -or -not (Test-Path $claude)) {
  Add-Content $log "$(Get-Date -Format 'yyyy-MM-dd HH:mm') | ERROR | claude.exe not found under the VS Code extension"
  exit 1
}

$tools = @(
  'Read', 'Write', 'Edit', 'Glob', 'Grep', 'Skill', 'ToolSearch', 'WebSearch', 'WebFetch',
  'Bash(node:*)', 'Bash(python:*)', 'Bash(cmd:*)', 'Bash(date:*)', 'Bash(ls:*)', 'Bash(mkdir:*)', 'Bash(cp:*)', 'Bash(tail:*)', 'Bash(head:*)', 'Bash(cat:*)', 'Bash(curl:*)',
  'PowerShell(node:*)', 'PowerShell(python:*)', 'PowerShell(Get-Date:*)', 'PowerShell(Get-Content:*)', 'PowerShell(Get-ChildItem:*)',
  'mcp__claude_ai_Taplio__get_post_analytics', 'mcp__claude_ai_Taplio__get_analytics_overview', 'mcp__claude_ai_Taplio__list_posts', 'mcp__claude_ai_Taplio__search_inspiration',
  'mcp__claude_ai_Notion__notion-search', 'mcp__claude_ai_Notion__notion-fetch', 'mcp__claude_ai_Notion__notion-create-pages', 'mcp__claude_ai_Notion__notion-update-page'
) -join ','

$prompt = if ($NotionOnly) {
  'Use the ql-morning-brief skill (.claude/skills/ql-morning-brief/SKILL.md) but run only step 7 (file the briefing in Notion) and step 9 (log), for today. Do not ask questions.'
} else {
  'Use the ql-morning-brief skill (.claude/skills/ql-morning-brief/SKILL.md) and run it for today: steps 0 to 7, then step 9. Skip step 8 (dashboard refresh needs an interactive session). This is an unattended run: do not ask questions; note problems in the briefing and the run log.'
}

"==== $(Get-Date -Format s) $(if ($NotionOnly) {'notion-only'} else {'full'}) run, $($ext.Name)" | Out-File (Join-Path $dir 'last-run.txt') -Encoding utf8
& $claude -p $prompt --allowedTools $tools --model sonnet --max-turns 250 2>&1 | Out-File (Join-Path $dir 'last-run.txt') -Append -Encoding utf8
if ($LASTEXITCODE -ne 0) { Add-Content $log "$(Get-Date -Format 'yyyy-MM-dd HH:mm') | ERROR | claude exited $LASTEXITCODE (see last-run.txt; a sign-in problem says 'claude auth login')" }
