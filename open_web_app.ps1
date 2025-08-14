# Hotel Management System Web App Launcher
# מערכת ניהול מלון - מפעיל גרסת ווב

Write-Host "Opening Hotel Management System Web App..." -ForegroundColor Green
Write-Host "פתיחת מערכת ניהול מלון - גרסת ווב" -ForegroundColor Cyan
Write-Host ""

try {
    # Check if index.html exists
    if (Test-Path "index.html") {
        Write-Host "Starting web application..." -ForegroundColor Yellow
        Start-Process "index.html"
        Write-Host ""
        Write-Host "Web application opened successfully!" -ForegroundColor Green
        Write-Host "המערכת נפתחה בהצלחה!" -ForegroundColor Cyan
    } else {
        Write-Host "Error: index.html not found!" -ForegroundColor Red
        Write-Host "שגיאה: הקובץ index.html לא נמצא!" -ForegroundColor Red
    }
} catch {
    Write-Host "Error opening web application: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "שגיאה בפתיחת המערכת: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "Press any key to continue..." -ForegroundColor Gray
Write-Host "לחץ על מקש כלשהו להמשך..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
