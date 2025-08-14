@echo off
title Hotel Management System - Web App
color 0A

echo.
echo ========================================
echo    מערכת ניהול מלון - גרסת ווב
echo    Hotel Management System - Web App
echo ========================================
echo.
echo Starting web application...
echo פתיחת המערכת...
echo.

if exist "index.html" (
    echo Opening index.html in default browser...
    start index.html
    echo.
    echo Web application opened successfully!
    echo המערכת נפתחה בהצלחה!
) else (
    echo ERROR: index.html not found!
    echo שגיאה: הקובץ index.html לא נמצא!
    echo.
    echo Please make sure all files are in this folder.
    echo אנא ודא שכל הקבצים נמצאים בתיקייה זו.
)

echo.
echo Press any key to close this window...
echo לחץ על מקש כלשהו לסגירת החלון...
pause >nul
