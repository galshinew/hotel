// Hotel Management System - JavaScript Part 2
// מערכת ניהול מלון - JavaScript חלק 2

// Check-in Form Handler
function handleCheckInSubmit(event) {
    event.preventDefault();
    
    const roomId = parseInt(document.getElementById('checkInRoom').value);
    const guestName = document.getElementById('checkInGuestName').value;
    const phoneNumber = document.getElementById('checkInPhone').value;
    const idNumber = document.getElementById('checkInId').value;
    const email = document.getElementById('checkInEmail').value;
    const reservationType = document.getElementById('checkInType').value;
    const notes = document.getElementById('checkInNotes').value;
    
    // Create guest
    const guestData = {
        id: currentData.guests.length + 1,
        name: guestName,
        phoneNumber: phoneNumber,
        idNumber: idNumber,
        email: email,
        notes: notes,
        registrationDate: new Date().toISOString()
    };
    currentData.guests.push(guestData);
    
    // Create reservation
    const reservationData = {
        id: currentData.reservations.length + 1,
        guestId: guestData.id,
        roomId: roomId,
        checkInTime: new Date().toISOString(),
        checkOutTime: null,
        reservationType: reservationType,
        totalAmount: 0, // Will be calculated on checkout
        isPaid: false
    };
    currentData.reservations.push(reservationData);
    
    // Update room status
    const roomIndex = currentData.rooms.findIndex(r => r.id === roomId);
    if (roomIndex !== -1) {
        currentData.rooms[roomIndex].status = 'תפוס';
        currentData.rooms[roomIndex].isOccupied = true;
        currentData.rooms[roomIndex].currentGuestId = guestData.id;
        currentData.rooms[roomIndex].checkInTime = new Date().toISOString();
    }
    
    // Create pending transaction
    const transactionData = {
        id: currentData.transactions.length + 1,
        transactionType: 'הזמנה',
        amount: 0,
        paymentMethod: 'תשלום בהמשך',
        description: `צ'ק אין - ${guestName} - חדר ${getRoomNumber(roomId)}`,
        transactionDate: new Date().toISOString()
    };
    currentData.transactions.push(transactionData);
    
    showMessage('צ\'ק אין הושלם בהצלחה!', 'success');
    closeModal('checkInModal');
    
    // Auto-save data
    autoSave();
    
    // Reset form and reload data
    event.target.reset();
    loadRoomsData();
    loadGuestsData();
    loadReservationsData();
    loadTransactionsData();
}

// Check-out Form Handler
function handleCheckOutSubmit(event) {
    event.preventDefault();
    
    const roomId = parseInt(document.getElementById('checkOutRoom').value);
    const amount = parseFloat(document.getElementById('checkOutAmount').value);
    const paymentMethod = document.getElementById('checkOutPayment').value;
    
    if (amount <= 0) {
        showMessage('סכום חייב להיות גדול מ-0', 'error');
        return;
    }
    
    // Find the reservation
    const reservation = currentData.reservations.find(r => r.roomId === roomId && !r.checkOutTime);
    if (reservation) {
        reservation.checkOutTime = new Date().toISOString();
        reservation.totalAmount = amount;
        reservation.isPaid = true;
    }
    
    // Update room status
    const roomIndex = currentData.rooms.findIndex(r => r.id === roomId);
    if (roomIndex !== -1) {
        currentData.rooms[roomIndex].status = 'ניקוי';
        currentData.rooms[roomIndex].isOccupied = false;
        currentData.rooms[roomIndex].currentGuestId = null;
        currentData.rooms[roomIndex].checkInTime = null;
    }
    
    // Create payment transaction
    const transactionData = {
        id: currentData.transactions.length + 1,
        transactionType: 'תשלום',
        amount: amount,
        paymentMethod: paymentMethod,
        description: `צ'ק אאוט - חדר ${getRoomNumber(roomId)}`,
        transactionDate: new Date().toISOString()
    };
    currentData.transactions.push(transactionData);
    
    showMessage('צ\'ק אאוט הושלם בהצלחה!', 'success');
    closeModal('checkOutModal');
    
    // Auto-save data
    autoSave();
    
    // Reset form and reload data
    event.target.reset();
    loadRoomsData();
    loadReservationsData();
    loadTransactionsData();
}

// Room Status Form Handler
function handleRoomStatusSubmit(event) {
    event.preventDefault();
    
    if (!selectedRoomId) {
        showMessage('נא לבחור חדר תחילה', 'warning');
        return;
    }
    
    const newStatus = document.getElementById('statusNewStatus').value;
    const notes = document.getElementById('statusNotes').value;
    
    // Update room status
    const roomIndex = currentData.rooms.findIndex(r => r.id === selectedRoomId);
    if (roomIndex !== -1) {
        const oldStatus = currentData.rooms[roomIndex].status;
        currentData.rooms[roomIndex].status = newStatus;
        
        // Update IsOccupied based on status
        if (newStatus === 'תפוס') {
            currentData.rooms[roomIndex].isOccupied = true;
        } else {
            currentData.rooms[roomIndex].isOccupied = false;
        }
        
        // Add diary entry if notes provided
        if (notes.trim()) {
            const diaryData = {
                id: currentData.diaryEntries.length + 1,
                title: `שינוי סטטוס חדר ${currentData.rooms[roomIndex].roomNumber}`,
                content: `שינוי סטטוס מ-${oldStatus} ל-${newStatus}. הערות: ${notes}`,
                entryType: 'תחזוקה',
                priority: 'בינונית',
                entryDate: new Date().toISOString(),
                isCompleted: false
            };
            currentData.diaryEntries.push(diaryData);
        }
        
        showMessage('סטטוס חדר עודכן בהצלחה!', 'success');
        closeModal('roomStatusModal');
        
        // Auto-save data
        autoSave();
        
        // Reset form and reload data
        event.target.reset();
        loadRoomsData();
        if (notes.trim()) {
            loadDiaryData();
        }
    }
}

// Drink Sale Form Handler
function handleDrinkSaleSubmit(event) {
    event.preventDefault();
    
    const drinkId = parseInt(document.getElementById('drinkSelect').value);
    const quantity = parseInt(document.getElementById('drinkQuantity').value);
    
    const drink = currentData.drinks.find(d => d.id === drinkId);
    if (!drink) {
        showMessage('משקה לא נמצא', 'error');
        return;
    }
    
    if (drink.stockQuantity < quantity) {
        showMessage('כמות במלאי לא מספיקה', 'error');
        return;
    }
    
    // Update stock
    drink.stockQuantity -= quantity;
    
    // Create transaction
    const totalAmount = drink.price * quantity;
    const transactionData = {
        id: currentData.transactions.length + 1,
        transactionType: 'מכירת משקאות',
        amount: totalAmount,
        paymentMethod: 'מזומן',
        description: `${drink.name} x${quantity}`,
        transactionDate: new Date().toISOString()
    };
    currentData.transactions.push(transactionData);
    
    showMessage('מכירה הושלמה בהצלחה!', 'success');
    
    // Auto-save data
    autoSave();
    
    // Reset form and reload data
    event.target.reset();
    document.getElementById('drinkTotal').textContent = '₪0';
    loadDrinksData();
    loadTransactionsData();
}

// Drink Management Functions
function loadDrinkOptions() {
    const drinkSelect = document.getElementById('drinkSelect');
    if (!drinkSelect) return;
    
    drinkSelect.innerHTML = '';
    
    currentData.drinks.forEach(drink => {
        if (drink.isAvailable && drink.stockQuantity > 0) {
            const option = document.createElement('option');
            option.value = drink.id;
            option.textContent = `${drink.name} - ₪${drink.price.toFixed(2)}`;
            drinkSelect.appendChild(option);
        }
    });
}

function updateDrinkTotal() {
    const drinkId = parseInt(document.getElementById('drinkSelect').value);
    const quantity = parseInt(document.getElementById('drinkQuantity').value) || 0;
    
    const drink = currentData.drinks.find(d => d.id === drinkId);
    if (drink) {
        const total = drink.price * quantity;
        document.getElementById('drinkTotal').textContent = `₪${total.toFixed(2)}`;
    }
}

// Check-out Details Loading
function loadCheckOutDetails() {
    const roomId = parseInt(document.getElementById('checkOutRoom').value);
    if (!roomId) return;
    
    const room = currentData.rooms.find(r => r.id === roomId);
    const reservation = currentData.reservations.find(r => r.roomId === roomId && !r.checkOutTime);
    
    if (room && reservation) {
        const guest = currentData.guests.find(g => g.id === reservation.guestId);
        if (guest) {
            document.getElementById('checkOutGuestInfo').textContent = guest.name;
        }
        
        if (room.checkInTime) {
            document.getElementById('checkOutCheckInTime').textContent = formatDateTime(room.checkInTime);
            
            // Calculate duration
            const checkInTime = new Date(room.checkInTime);
            const now = new Date();
            const durationMs = now - checkInTime;
            const durationHours = Math.ceil(durationMs / (1000 * 60 * 60));
            
            document.getElementById('checkOutDuration').textContent = `${durationHours} שעות`;
            
            // Calculate estimated amount
            let estimatedAmount = 0;
            if (durationHours <= 1) {
                estimatedAmount = room.hourlyRate;
            } else if (durationHours <= 24) {
                estimatedAmount = room.hourlyRate * durationHours;
            } else {
                const days = Math.ceil(durationHours / 24);
                estimatedAmount = room.nightlyRate * days;
            }
            
            document.getElementById('checkOutAmount').value = estimatedAmount.toFixed(2);
        }
    }
}

// Transaction Summary
function updateTransactionSummary() {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    
    const dailyTotal = currentData.transactions
        .filter(t => new Date(t.transactionDate) >= startOfDay)
        .reduce((sum, t) => sum + t.amount, 0);
    
    const monthlyTotal = currentData.transactions
        .filter(t => new Date(t.transactionDate) >= startOfMonth)
        .reduce((sum, t) => sum + t.amount, 0);
    
    document.getElementById('dailyTotal').textContent = `₪${dailyTotal.toFixed(2)}`;
    document.getElementById('monthlyTotal').textContent = `₪${monthlyTotal.toFixed(2)}`;
}

// Report Generation Functions
function generateDailyReport() {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    
    const dailyTransactions = currentData.transactions
        .filter(t => new Date(t.transactionDate) >= startOfDay);
    
    const dailyReservations = currentData.reservations
        .filter(r => new Date(r.checkInTime) >= startOfDay);
    
    const dailyGuests = currentData.guests
        .filter(g => new Date(g.registrationDate) >= startOfDay);
    
    let report = `דוח יומי - ${formatDate(today)}\n`;
    report += '='.repeat(50) + '\n\n';
    
    report += `סה"כ עסקאות: ${dailyTransactions.length}\n`;
    report += `סה"כ הכנסות: ₪${dailyTransactions.reduce((sum, t) => sum + t.amount, 0).toFixed(2)}\n`;
    report += `סה"כ הזמנות: ${dailyReservations.length}\n`;
    report += `סה"כ אורחים חדשים: ${dailyGuests.length}\n\n`;
    
    if (dailyTransactions.length > 0) {
        report += 'פירוט עסקאות:\n';
        dailyTransactions.forEach(t => {
            report += `- ${t.description}: ₪${t.amount.toFixed(2)} (${t.paymentMethod})\n`;
        });
    }
    
    document.getElementById('reportText').value = report;
}

function generateMonthlyReport() {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    
    const monthlyTransactions = currentData.transactions
        .filter(t => new Date(t.transactionDate) >= startOfMonth);
    
    const monthlyReservations = currentData.reservations
        .filter(r => new Date(r.checkInTime) >= startOfMonth);
    
    let report = `דוח חודשי - ${today.toLocaleDateString('he-IL', { month: 'long', year: 'numeric' })}\n`;
    report += '='.repeat(50) + '\n\n';
    
    report += `סה"כ עסקאות: ${monthlyTransactions.length}\n`;
    report += `סה"כ הכנסות: ₪${monthlyTransactions.reduce((sum, t) => sum + t.amount, 0).toFixed(2)}\n`;
    report += `סה"כ הזמנות: ${monthlyReservations.length}\n\n`;
    
    // Group by transaction type
    const transactionTypes = {};
    monthlyTransactions.forEach(t => {
        if (!transactionTypes[t.transactionType]) {
            transactionTypes[t.transactionType] = 0;
        }
        transactionTypes[t.transactionType] += t.amount;
    });
    
    report += 'הכנסות לפי סוג:\n';
    Object.entries(transactionTypes).forEach(([type, amount]) => {
        report += `- ${type}: ₪${amount.toFixed(2)}\n`;
    });
    
    document.getElementById('reportText').value = report;
}

function generateOccupancyReport() {
    const totalRooms = currentData.rooms.length;
    const occupiedRooms = currentData.rooms.filter(r => r.status === 'תפוס').length;
    const cleaningRooms = currentData.rooms.filter(r => r.status === 'ניקוי').length;
    const maintenanceRooms = currentData.rooms.filter(r => r.status === 'תחזוקה').length;
    const availableRooms = currentData.rooms.filter(r => r.status === 'זמין').length;
    
    let report = 'דוח תפוסת חדרים\n';
    report += '='.repeat(50) + '\n\n';
    
    report += `סה"כ חדרים: ${totalRooms}\n`;
    report += `חדרים תפוסים: ${occupiedRooms}\n`;
    report += `חדרים בניקוי: ${cleaningRooms}\n`;
    report += `חדרים בתחזוקה: ${maintenanceRooms}\n`;
    report += `חדרים זמינים: ${availableRooms}\n\n`;
    
    report += 'פירוט לפי חדר:\n';
    currentData.rooms.forEach(room => {
        const guestName = room.currentGuestId ? getGuestName(room.currentGuestId) : '-';
        report += `חדר ${room.roomNumber}: ${room.status} - ${guestName}\n`;
    });
    
    document.getElementById('reportText').value = report;
}

function generateFinancialReport() {
    const totalIncome = currentData.transactions
        .filter(t => t.transactionType === 'תשלום' || t.transactionType === 'מכירת משקאות')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const totalPending = currentData.transactions
        .filter(t => t.transactionType === 'הזמנה')
        .reduce((sum, t) => sum + t.amount, 0);
    
    let report = 'דוח כספי\n';
    report += '='.repeat(50) + '\n\n';
    
    report += `סה"כ הכנסות: ₪${totalIncome.toFixed(2)}\n`;
    report += `סה"כ תשלומים בהמשך: ₪${totalPending.toFixed(2)}\n\n`;
    
    // Group by payment method
    const paymentMethods = {};
    currentData.transactions
        .filter(t => t.transactionType === 'תשלום')
        .forEach(t => {
            if (!paymentMethods[t.paymentMethod]) {
                paymentMethods[t.paymentMethod] = 0;
            }
            paymentMethods[t.paymentMethod] += t.amount;
        });
    
    report += 'תשלומים לפי אמצעי תשלום:\n';
    Object.entries(paymentMethods).forEach(([method, amount]) => {
        report += `- ${method}: ₪${amount.toFixed(2)}\n`;
    });
    
    document.getElementById('reportText').value = report;
}

// Utility Functions
function refreshRooms() {
    loadRoomsData();
    showMessage('נתוני חדרים רועננו', 'success');
}

function editRoom() {
    if (!selectedRoomId) {
        showMessage('נא לבחור חדר תחילה', 'warning');
        return;
    }
    showMessage('פונקציונליות עריכת חדר תתווסף בגרסה הבאה', 'info');
}

function updateGuest() {
    if (!selectedGuestId) {
        showMessage('נא לבחור אורח תחילה', 'warning');
        return;
    }
    
    const guestForm = document.getElementById('guestForm');
    if (guestForm) {
        guestForm.dispatchEvent(new Event('submit'));
    }
}

function deleteGuest() {
    if (!selectedGuestId) {
        showMessage('נא לבחור אורח תחילה', 'warning');
        return;
    }
    
    if (confirm('האם אתה בטוח שברצונך למחוק אורח זה?')) {
        const guestIndex = currentData.guests.findIndex(g => g.id === selectedGuestId);
        if (guestIndex !== -1) {
            currentData.guests.splice(guestIndex, 1);
            showMessage('אורח נמחק בהצלחה', 'success');
            
            // Auto-save data
            autoSave();
            
            selectedGuestId = null;
            document.getElementById('guestForm').reset();
            loadGuestsData();
        }
    }
}

function completeDiaryEntry() {
    const selectedRow = document.querySelector('#diaryTableBody tr.selected');
    if (!selectedRow) {
        showMessage('נא לבחור רשומת יומן תחילה', 'warning');
        return;
    }
    
    const entryId = parseInt(selectedRow.cells[0].textContent);
    const entryIndex = currentData.diaryEntries.findIndex(e => e.id === entryId);
    
    if (entryIndex !== -1) {
        currentData.diaryEntries[entryIndex].isCompleted = true;
        currentData.diaryEntries[entryIndex].completedDate = new Date().toISOString();
        showMessage('רשומת יומן סומנה כהושלמה', 'success');
        
        // Auto-save data
        autoSave();
        
        loadDiaryData();
    }
}

// Export data to JSON (for backup purposes)
function exportData() {
    const dataStr = JSON.stringify(currentData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `hotel_data_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
}

// Import data from JSON
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedData = JSON.parse(e.target.result);
            currentData = importedData;
            showMessage('נתונים יובאו בהצלחה', 'success');
            
            // Reload all data
            loadRoomsData();
            loadGuestsData();
            loadReservationsData();
            loadTransactionsData();
            loadDiaryData();
            loadDrinksData();
        } catch (error) {
            showMessage('שגיאה בייבוא נתונים', 'error');
        }
    };
    reader.readAsText(file);
}

// Add export/import buttons to the page
document.addEventListener('DOMContentLoaded', function() {
    // Add export button to header
    const header = document.querySelector('header');
    if (header) {
        const exportButton = document.createElement('button');
        exportButton.className = 'btn btn-info';
        exportButton.textContent = 'ייצא נתונים';
        exportButton.onclick = exportData;
        exportButton.style.marginTop = '10px';
        header.appendChild(exportButton);
        
        // Add import button
        const importButton = document.createElement('input');
        importButton.type = 'file';
        importButton.accept = '.json';
        importButton.style.display = 'none';
        importButton.onchange = importData;
        
        const importLabel = document.createElement('label');
        importLabel.className = 'btn btn-warning';
        importLabel.textContent = 'ייבא נתונים';
        importLabel.style.marginTop = '10px';
        importLabel.style.marginRight = '10px';
        importLabel.onclick = () => importButton.click();
        
        header.appendChild(importLabel);
        header.appendChild(importButton);
    }
});
