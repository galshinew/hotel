// Hotel Management System - JavaScript
// מערכת ניהול מלון - JavaScript

// Global variables
let currentData = {
    rooms: [],
    guests: [],
    reservations: [],
    transactions: [],
    diaryEntries: [],
    drinks: []
};

let selectedRoomId = null;
let selectedGuestId = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Set up tab switching
    setupTabs();
    
    // Set up form submissions
    setupForms();
    
    // Set up modal functionality
    setupModals();
    
    // Load initial data
    loadInitialData();
    
    // Set up event listeners
    setupEventListeners();
}

// Tab Management
function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all tabs and buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to selected tab and button
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
            
            // Load data for the selected tab
            loadTabData(targetTab);
        });
    });
}

function loadTabData(tabName) {
    switch(tabName) {
        case 'rooms':
            loadRoomsData();
            break;
        case 'guests':
            loadGuestsData();
            break;
        case 'reservations':
            loadReservationsData();
            break;
        case 'transactions':
            loadTransactionsData();
            break;
        case 'diary':
            loadDiaryData();
            break;
        case 'drinks':
            loadDrinksData();
            break;
        case 'reports':
            // Reports are generated on demand
            break;
    }
}

// Form Management
function setupForms() {
    // Guest form
    const guestForm = document.getElementById('guestForm');
    if (guestForm) {
        guestForm.addEventListener('submit', handleGuestSubmit);
    }
    
    // Diary form
    const diaryForm = document.getElementById('diaryForm');
    if (diaryForm) {
        diaryForm.addEventListener('submit', handleDiarySubmit);
    }
    
    // Check-in form
    const checkInForm = document.getElementById('checkInForm');
    if (checkInForm) {
        checkInForm.addEventListener('submit', handleCheckInSubmit);
    }
    
    // Check-out form
    const checkOutForm = document.getElementById('checkOutForm');
    if (checkOutForm) {
        checkOutForm.addEventListener('submit', handleCheckOutSubmit);
    }
    
    // Room status form
    const roomStatusForm = document.getElementById('roomStatusForm');
    if (roomStatusForm) {
        roomStatusForm.addEventListener('submit', handleRoomStatusSubmit);
    }
    
    // Drink sale form
    const drinkSaleForm = document.getElementById('drinkSaleForm');
    if (drinkSaleForm) {
        drinkSaleForm.addEventListener('submit', handleDrinkSaleSubmit);
    }
}

// Modal Management
function setupModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close');
    
    // Close modal when clicking on X
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.style.display = 'none';
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Event Listeners
function setupEventListeners() {
    // Drink quantity change
    const drinkQuantity = document.getElementById('drinkQuantity');
    if (drinkQuantity) {
        drinkQuantity.addEventListener('change', updateDrinkTotal);
    }
    
    // Drink selection change
    const drinkSelect = document.getElementById('drinkSelect');
    if (drinkSelect) {
        drinkSelect.addEventListener('change', updateDrinkTotal);
    }
    
    // Check-out room selection
    const checkOutRoom = document.getElementById('checkOutRoom');
    if (checkOutRoom) {
        checkOutRoom.addEventListener('change', loadCheckOutDetails);
    }
}

// Data Loading Functions
function loadInitialData() {
    // Try to load data from localStorage first
    if (!loadDataFromStorage()) {
        // Create sample data if no data exists
        createSampleData();
    }
    
    // Load rooms data first
    loadRoomsData();
}

function createSampleData() {
    // Sample rooms
    currentData.rooms = [
        { id: 1, roomNumber: 1, roomType: 'סטנדרט', status: 'זמין', isOccupied: false, hourlyRate: 50, nightlyRate: 200, checkInTime: null, currentGuestId: null },
        { id: 2, roomNumber: 2, roomType: 'סטנדרט', status: 'זמין', isOccupied: false, hourlyRate: 50, nightlyRate: 200, checkInTime: null, currentGuestId: null },
        { id: 3, roomNumber: 3, roomType: 'סטנדרט', status: 'זמין', isOccupied: false, hourlyRate: 50, nightlyRate: 200, checkInTime: null, currentGuestId: null },
        { id: 4, roomNumber: 4, roomType: 'סטנדרט', status: 'זמין', isOccupied: false, hourlyRate: 50, nightlyRate: 200, checkInTime: null, currentGuestId: null },
        { id: 5, roomNumber: 5, roomType: 'סטנדרט', status: 'זמין', isOccupied: false, hourlyRate: 50, nightlyRate: 200, checkInTime: null, currentGuestId: null },
        { id: 6, roomNumber: 6, roomType: 'סטנדרט', status: 'זמין', isOccupied: false, hourlyRate: 50, nightlyRate: 200, checkInTime: null, currentGuestId: null }
    ];
    
    // Sample drinks
    currentData.drinks = [
        { id: 1, name: 'בירה', price: 15, category: 'Beer', stockQuantity: 50, isAvailable: true },
        { id: 2, name: 'יין', price: 25, category: 'Wine', stockQuantity: 30, isAvailable: true },
        { id: 3, name: 'קולה', price: 8, category: 'SoftDrinks', stockQuantity: 100, isAvailable: true },
        { id: 4, name: 'קפה', price: 12, category: 'Coffee', stockQuantity: 80, isAvailable: true },
        { id: 5, name: 'תה', price: 10, category: 'Tea', stockQuantity: 60, isAvailable: true },
        { id: 6, name: 'מים', price: 5, category: 'Other', stockQuantity: 200, isAvailable: true }
    ];
    
    // Initialize other arrays
    currentData.guests = [];
    currentData.reservations = [];
    currentData.transactions = [];
    currentData.diaryEntries = [];
    
    // Save to localStorage
    saveData();
}

function loadRoomsData() {
    const tbody = document.getElementById('roomsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    currentData.rooms.forEach(room => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${room.roomNumber}</td>
            <td>${room.roomType}</td>
            <td class="status-${getStatusClass(room.status)}">${room.status}</td>
            <td>${room.currentGuestId ? getGuestName(room.currentGuestId) : '-'}</td>
            <td>${room.checkInTime ? formatDateTime(room.checkInTime) : '-'}</td>
            <td>₪${room.hourlyRate.toFixed(2)}</td>
            <td>₪${room.nightlyRate.toFixed(2)}</td>
        `;
        
        // Add click event to select room
        row.addEventListener('click', () => selectRoom(room.id));
        tbody.appendChild(row);
    });
}

function loadGuestsData() {
    const tbody = document.getElementById('guestsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    currentData.guests.forEach(guest => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${guest.id}</td>
            <td>${guest.name}</td>
            <td>${guest.phoneNumber}</td>
            <td>${guest.idNumber}</td>
            <td>${formatDate(guest.registrationDate)}</td>
        `;
        
        // Add click event to select guest
        row.addEventListener('click', () => selectGuest(guest.id));
        tbody.appendChild(row);
    });
}

function loadReservationsData() {
    const tbody = document.getElementById('reservationsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    currentData.reservations.forEach(reservation => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${reservation.id}</td>
            <td>${getGuestName(reservation.guestId)}</td>
            <td>${getRoomNumber(reservation.roomId)}</td>
            <td>${formatDateTime(reservation.checkInTime)}</td>
            <td>${reservation.checkOutTime ? formatDateTime(reservation.checkOutTime) : '-'}</td>
            <td>${reservation.reservationType}</td>
            <td>₪${reservation.totalAmount.toFixed(2)}</td>
            <td>${reservation.isPaid ? 'כן' : 'לא'}</td>
        `;
        tbody.appendChild(row);
    });
}

function loadTransactionsData() {
    const tbody = document.getElementById('transactionsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    currentData.transactions.forEach(transaction => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${transaction.id}</td>
            <td>${transaction.transactionType}</td>
            <td>₪${transaction.amount.toFixed(2)}</td>
            <td>${transaction.paymentMethod}</td>
            <td>${transaction.description}</td>
            <td>${formatDateTime(transaction.transactionDate)}</td>
        `;
        tbody.appendChild(row);
    });
    
    // Update summary
    updateTransactionSummary();
}

function loadDiaryData() {
    const tbody = document.getElementById('diaryTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    currentData.diaryEntries.forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${entry.id}</td>
            <td>${entry.title}</td>
            <td>${entry.entryType}</td>
            <td>${entry.priority}</td>
            <td>${formatDateTime(entry.entryDate)}</td>
            <td>${entry.isCompleted ? 'כן' : 'לא'}</td>
        `;
        
        // Add click event to select entry
        row.addEventListener('click', () => selectDiaryEntry(entry.id));
        tbody.appendChild(row);
    });
}

function loadDrinksData() {
    const tbody = document.getElementById('drinksTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    currentData.drinks.forEach(drink => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${drink.id}</td>
            <td>${drink.name}</td>
            <td>₪${drink.price.toFixed(2)}</td>
            <td>${drink.category}</td>
            <td>${drink.stockQuantity}</td>
            <td>${drink.isAvailable ? 'כן' : 'לא'}</td>
        `;
        tbody.appendChild(row);
    });
    
    // Load drink options for sale form
    loadDrinkOptions();
}

// Helper Functions
function getStatusClass(status) {
    switch(status) {
        case 'זמין': return 'available';
        case 'תפוס': return 'occupied';
        case 'ניקוי': return 'cleaning';
        case 'תחזוקה': return 'maintenance';
        case 'לא בשימוש': return 'out-of-service';
        default: return 'available';
    }
}

function getGuestName(guestId) {
    const guest = currentData.guests.find(g => g.id === guestId);
    return guest ? guest.name : 'לא ידוע';
}

function getRoomNumber(roomId) {
    const room = currentData.rooms.find(r => r.id === roomId);
    return room ? room.roomNumber : 'לא ידוע';
}

function formatDateTime(dateTime) {
    if (!dateTime) return '-';
    const date = new Date(dateTime);
    return date.toLocaleString('he-IL');
}

function formatDate(date) {
    if (!date) return '-';
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString('he-IL');
}

function showMessage(message, type = 'success') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Insert at the top of the active tab
    const activeTab = document.querySelector('.tab-content.active');
    if (activeTab) {
        activeTab.insertBefore(messageDiv, activeTab.firstChild);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

// Selection Functions
function selectRoom(roomId) {
    selectedRoomId = roomId;
    // Highlight selected row
    document.querySelectorAll('#roomsTableBody tr').forEach(row => {
        row.classList.remove('selected');
    });
    event.target.closest('tr').classList.add('selected');
}

function selectGuest(guestId) {
    selectedGuestId = guestId;
    const guest = currentData.guests.find(g => g.id === guestId);
    if (guest) {
        // Populate form
        document.getElementById('guestName').value = guest.name;
        document.getElementById('guestPhone').value = guest.phoneNumber;
        document.getElementById('guestId').value = guest.idNumber;
        document.getElementById('guestEmail').value = guest.email || '';
        document.getElementById('guestNotes').value = guest.notes || '';
    }
}

function selectDiaryEntry(entryId) {
    // Highlight selected row
    document.querySelectorAll('#diaryTableBody tr').forEach(row => {
        row.classList.remove('selected');
    });
    event.target.closest('tr').classList.add('selected');
}

// Form Handlers
function handleGuestSubmit(event) {
    event.preventDefault();
    
    const guestData = {
        name: document.getElementById('guestName').value,
        phoneNumber: document.getElementById('guestPhone').value,
        idNumber: document.getElementById('guestId').value,
        email: document.getElementById('guestEmail').value,
        notes: document.getElementById('guestNotes').value,
        registrationDate: new Date().toISOString()
    };
    
    if (selectedGuestId) {
        // Update existing guest
        const guestIndex = currentData.guests.findIndex(g => g.id === selectedGuestId);
        if (guestIndex !== -1) {
            currentData.guests[guestIndex] = { ...currentData.guests[guestIndex], ...guestData };
            showMessage('אורח עודכן בהצלחה!', 'success');
        }
    } else {
        // Add new guest
        guestData.id = currentData.guests.length + 1;
        currentData.guests.push(guestData);
        showMessage('אורח נוסף בהצלחה!', 'success');
    }
    
    // Auto-save data
    autoSave();
    
    // Reset form and reload data
    event.target.reset();
    selectedGuestId = null;
    loadGuestsData();
}

function handleDiarySubmit(event) {
    event.preventDefault();
    
    const diaryData = {
        title: document.getElementById('diaryTitle').value,
        content: document.getElementById('diaryContent').value,
        entryType: document.getElementById('diaryType').value,
        priority: document.getElementById('diaryPriority').value,
        entryDate: new Date().toISOString(),
        isCompleted: false
    };
    
    diaryData.id = currentData.diaryEntries.length + 1;
    currentData.diaryEntries.push(diaryData);
    
    showMessage('רשומת יומן נוספה בהצלחה!', 'success');
    
    // Auto-save data
    autoSave();
    
    // Reset form and reload data
    event.target.reset();
    loadDiaryData();
}

// Modal Functions
function openCheckIn() {
    // Load available rooms
    const roomSelect = document.getElementById('checkInRoom');
    roomSelect.innerHTML = '';
    
    const availableRooms = currentData.rooms.filter(r => r.status === 'זמין');
    availableRooms.forEach(room => {
        const option = document.createElement('option');
        option.value = room.id;
        option.textContent = `חדר ${room.roomNumber}`;
        roomSelect.appendChild(option);
    });
    
    openModal('checkInModal');
}

function openCheckOut() {
    // Load occupied rooms
    const roomSelect = document.getElementById('checkOutRoom');
    roomSelect.innerHTML = '';
    
    const occupiedRooms = currentData.rooms.filter(r => r.status === 'תפוס');
    occupiedRooms.forEach(room => {
        const option = document.createElement('option');
        option.value = room.id;
        option.textContent = `חדר ${room.roomNumber}`;
        roomSelect.appendChild(option);
    });
    
    openModal('checkOutModal');
}

function changeRoomStatus() {
    if (!selectedRoomId) {
        showMessage('נא לבחור חדר תחילה', 'warning');
        return;
    }
    
    const room = currentData.rooms.find(r => r.id === selectedRoomId);
    if (room) {
        document.getElementById('statusRoomNumber').textContent = room.roomNumber;
        document.getElementById('statusCurrentStatus').textContent = room.status;
        document.getElementById('statusNewStatus').value = room.status;
        openModal('roomStatusModal');
    }
}

// Additional functions will be added in the next part...

// LocalStorage Functions
function saveData() {
    try {
        localStorage.setItem('hotelManagementData', JSON.stringify(currentData));
    } catch (error) {
        console.error('Error saving data to localStorage:', error);
    }
}

function loadDataFromStorage() {
    try {
        const savedData = localStorage.getItem('hotelManagementData');
        if (savedData) {
            currentData = JSON.parse(savedData);
            return true;
        }
    } catch (error) {
        console.error('Error loading data from localStorage:', error);
    }
    return false;
}

// Auto-save data when it changes
function autoSave() {
    saveData();
}
