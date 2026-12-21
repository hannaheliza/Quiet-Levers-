@echo off
rem Daily Quiet Levers Substack snapshot + workbook rebuild (run by Task Scheduler at 7:00).
cd /d "%~dp0.."
echo ==== %date% %time% >> "inputs\substack-stats\run-log.txt"
node tools\substack-snapshot.mjs >> "inputs\substack-stats\run-log.txt" 2>&1
python -I tools\py\build_conversions.py >> "inputs\substack-stats\run-log.txt" 2>&1
