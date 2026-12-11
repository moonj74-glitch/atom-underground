@echo off
rem Atom Underground with Talk with a friend (optional; uses Claude API credits).
rem Needs Python and: py -m pip install anthropic
rem Needs the user environment variable BACKGROUND_ANTHROPIC_API_KEY.
rem This window only starts the helper. It does not open a browser.
rem When it says it is ready, open http://127.0.0.1:8766/ yourself. Close this window to stop.
cd /d "%~dp0"
py -3 ai_friend.py %*
if errorlevel 1 pause
