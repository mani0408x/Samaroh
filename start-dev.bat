@echo off
echo Starting Samaroh Development Environment...

start "Backend Server" cmd /k "cd backend && npm run dev"
start "Frontend Admin Panel" cmd /k "cd admin-panel && npm run dev"

echo Servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
pause
