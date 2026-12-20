@echo off
title Portfolio Project Manager (Local Tool)
echo Starting Local Portfolio Project Manager on http://127.0.0.1:4000 ...
start "" "http://127.0.0.1:4000"
node "%~dp0server.js"
pause
