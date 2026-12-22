@echo off
setlocal EnableExtensions DisableDelayedExpansion
rem READY development checkpoint utility v1.0 - Stable release.
rem Run from the repository containing this file.
rem Usage: bpcc-checkpoint-v1.0.cmd 13.1A "src\app.js" [file2] [file3] [file4]

cd /d "%~dp0" || goto :failed
if "%~1"=="" goto :usage
if "%~2"=="" goto :usage
if not "%~6"=="" (
  echo STOP: Maximum four files per checkpoint.
  exit /b 2
)
set "TASK=%~1"
rem Reject task identifiers outside BPCC's simple naming alphabet.
echo(%TASK%| findstr /R /X /C:"[A-Za-z0-9][A-Za-z0-9.-]*" >nul
if errorlevel 1 (
  echo STOP: Invalid task identifier. Use letters, numbers, dots and hyphens.
  exit /b 2
)
for /f "delims=" %%B in ('git symbolic-ref --quiet --short HEAD 2^>nul') do set "BRANCH=%%B"
if not defined BRANCH (
  echo STOP: No active branch.
  exit /b 2
)
if /i "%BRANCH%"=="bpcc-active" (
  echo STOP: This tool cannot run on production.
  exit /b 2
)
echo(%BRANCH%| findstr /B /C:"sprint-" >nul
if errorlevel 1 (
  echo STOP: Expected a sprint- branch. Current: %BRANCH%
  exit /b 2
)
rem Show the exact push destination: a remote name alone can be misleading.
for /f "delims=" %%R in ('git remote get-url --push origin 2^>nul') do set "DESTINATION=%%R"
if not defined DESTINATION goto :failed
echo Branch: %BRANCH%
echo Push destination: %DESTINATION%
rem Distinguish differences (1) from a Git error (2 or higher).
git diff --cached --quiet
if errorlevel 2 goto :failed
if errorlevel 1 (
  echo STOP: Files are already staged. Inspect with git diff --cached --name-status.
  exit /b 2
)
rem Validate every requested path before modifying the staging area.
if not exist "%~2" goto :missing2
if exist "%~2\" goto :directory
if not "%~3"=="" (
  if not exist "%~3" goto :missing3
  if exist "%~3\" goto :directory
)
if not "%~4"=="" (
  if not exist "%~4" goto :missing4
  if exist "%~4\" goto :directory
)
if not "%~5"=="" (
  if not exist "%~5" goto :missing5
  if exist "%~5\" goto :directory
)
rem Dry-run checks the complete explicit file list before real staging.
if not "%~5"=="" goto :four
if not "%~4"=="" goto :three
if not "%~3"=="" goto :two
git add -n -- "%~2" || goto :failed
git add -- "%~2" || goto :failed
goto :review
:two
git add -n -- "%~2" "%~3" || goto :failed
git add -- "%~2" "%~3" || goto :failed
goto :review
:three
git add -n -- "%~2" "%~3" "%~4" || goto :failed
git add -- "%~2" "%~3" "%~4" || goto :failed
goto :review
:four
git add -n -- "%~2" "%~3" "%~4" "%~5" || goto :failed
git add -- "%~2" "%~3" "%~4" "%~5" || goto :failed
:review
git diff --cached --quiet
if errorlevel 2 goto :failed
if not errorlevel 1 (
  echo STOP: No staged changes; no empty commit created.
  exit /b 2
)
echo.
echo Staged files:
git diff --cached --name-status || goto :failed
echo.
choice /C YN /N /M "Commit these files and push to origin/%BRANCH%? [Y/N] "
if errorlevel 255 goto :failed
if errorlevel 2 goto :cancelled
if not errorlevel 1 goto :cancelled
rem Only a confirmed Y (errorlevel 1) reaches the commit.
git commit -m "BPCC checkpoint: %TASK%" || goto :failed
git push origin "%BRANCH%" || goto :failed
for /f "delims=" %%H in ('git rev-parse HEAD') do set "LOCAL_HEAD=%%H"
for /f "tokens=1" %%H in ('git ls-remote --exit-code origin "refs/heads/%BRANCH%"') do set "REMOTE_HEAD=%%H"
if not defined LOCAL_HEAD goto :failed
if not defined REMOTE_HEAD goto :failed
if /i not "%LOCAL_HEAD%"=="%REMOTE_HEAD%" (
  echo STOP: Remote does not match local HEAD. Inspect Git status.
  exit /b 1
)
echo.
echo SUCCESS: %BRANCH% at %LOCAL_HEAD%
exit /b 0
:cancelled
echo CANCELLED. Staged changes remain for review.
exit /b 1
:missing2
echo STOP: File does not exist: %~2
exit /b 2
:missing3
echo STOP: File does not exist: %~3
exit /b 2
:missing4
echo STOP: File does not exist: %~4
exit /b 2
:missing5
echo STOP: File does not exist: %~5
exit /b 2
:directory
echo STOP: Directories are not allowed. Specify individual files.
exit /b 2
:usage
echo USAGE: bpcc-checkpoint-v1.0.cmd "Task ID" "file1" [file2] [file3] [file4]
exit /b 2
:failed
echo STOP: Validation or Git operation failed. Inspect git status before retrying.
echo NOTE: If staging succeeded, changes may remain staged; no automatic rollback performed.
exit /b 1
