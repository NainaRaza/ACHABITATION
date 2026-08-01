@echo off
cd /d %~dp0
node scripts\check-syntax.mjs || exit /b 1
node tests\frontend-smoke.test.mjs || exit /b 1
node tests\frontend-expenses.test.mjs || exit /b 1
node tests\frontend-ui-structure.test.mjs || exit /b 1
node tests\frontend-flow.test.mjs || exit /b 1
echo Frontend smoke tests OK
echo Frontend expense domain tests OK
echo Frontend UI structure tests OK
echo Frontend flow tests OK
