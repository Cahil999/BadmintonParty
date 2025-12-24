document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    setupControls();
    setupFAQ();
});

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page-container');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetPage = item.getAttribute('data-target');

            // Allow navigating to pages that exist
            if (targetPage && document.getElementById(targetPage)) {
                // Update Nav
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');

                // Update Page
                pages.forEach(page => page.classList.remove('active'));
                document.getElementById(targetPage).classList.add('active');
            }
        });
    });
}

function setupControls() {
    // Locate the "Create New Game" button and attach event
    const createGameBtn = document.getElementById('create-game-btn');
    if (createGameBtn) {
        createGameBtn.onclick = () => togglePlayerSelectionModal(true);
    }
}

function toggleGameBoard(show) {
    const boardPage = document.getElementById('game-board-page');
    const listPage = document.getElementById('party-list-page');

    if (show) {
        // Show board, hide list
        listPage.classList.remove('active');
        boardPage.classList.add('active');
    } else {
        // Hide board, show list
        boardPage.classList.remove('active');
        listPage.classList.add('active');
    }
}

function toggleModal(show) {
    const modal = document.getElementById('scoring-modal');
    if (show) {
        modal.classList.add('active');
    } else {
        modal.classList.remove('active');
    }
}

// Add event listener to Start/Score buttons to open modal for demo
document.addEventListener('click', (e) => {
    if ((e.target.classList.contains('btn-success') && e.target.textContent === 'Start') ||
        e.target.closest('.score-display')) {
        toggleModal(true);
    }
});

function openCourtDetail() {
    // Hide all pages
    const pages = document.querySelectorAll('.page-container');
    pages.forEach(page => page.classList.remove('active'));

    // Show Detail Page
    document.getElementById('court-detail-page').classList.add('active');

    // Scroll to top
    window.scrollTo(0, 0);
}

function backToCourts() {
    // Hide all pages
    const pages = document.querySelectorAll('.page-container');
    pages.forEach(page => page.classList.remove('active'));

    // Show Courts Page
    document.getElementById('courts-page').classList.add('active');
}


function enterApp() {
    const landing = document.getElementById('landing-page');
    const app = document.getElementById('app-container');

    // Fade out landing
    landing.style.transition = 'opacity 0.5s ease-in-out';
    landing.style.opacity = '0';

    setTimeout(() => {
        landing.style.display = 'none';
        app.style.display = 'block';

        // Trigger generic fade in for app if desired, but elements animate in locally
        app.style.animation = 'fadeIn 0.5s ease-out';
    }, 500);
}

function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            // Toggle active state
            const isActive = item.classList.contains('active');

            // Close others (optional - can keep multiple open if preferred, but accordion style usually one)
            faqItems.forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                    other.querySelector('.faq-answer').style.display = 'none';
                    other.querySelector('.toggle').textContent = '+';
                }
            });

            if (!isActive) {
                item.classList.add('active');
                item.querySelector('.faq-answer').style.display = 'block';
                item.querySelector('.toggle').textContent = '-';
            } else {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.display = 'none';
                item.querySelector('.toggle').textContent = '+';
            }
        });
    });
}

let selectedPlayers = [];

function togglePlayerSelectionModal(show) {
    const modal = document.getElementById('player-selection-modal');
    if (show) {
        modal.classList.add('active');
        // Reset selection when opening
        selectedPlayers = [];
        document.querySelectorAll('.player-select-item').forEach(item => {
            item.classList.remove('selected');
        });
        updateCreateButton();
    } else {
        modal.classList.remove('active');
    }
}

function togglePlayerSelection(element) {
    element.classList.toggle('selected');
    const playerName = element.querySelector('.player-name').textContent;

    if (element.classList.contains('selected')) {
        selectedPlayers.push(playerName);
    } else {
        selectedPlayers = selectedPlayers.filter(p => p !== playerName);
    }
    updateCreateButton();
}

function updateCreateButton() {
    const btn = document.querySelector('#player-selection-modal .btn-primary');
    btn.textContent = `สร้างเกม (${selectedPlayers.length})`;
}

function confirmCreateGame() {
    if (selectedPlayers.length === 0) {
        alert('กรุณาเลือกผู้เล่นอย่างน้อย 1 คน');
        return;
    }
    clearBoard(); // Clear previous game state
    renderReadyPlayers();
    togglePlayerSelectionModal(false); // Close modal
    toggleGameBoard(true);
}

function clearBoard() {
    // Remove all board items from ALL columns and slots
    document.querySelectorAll('.board-item').forEach(item => item.remove());
}

function renderReadyPlayers() {
    const container = document.getElementById('ready-players-container');
    if (!container) return;

    container.innerHTML = ''; // Clear existing

    selectedPlayers.forEach((player, index) => {
        const cardId = `card-${player}-${index}`; // unique id
        const level = Math.floor(Math.random() * 50) + 1; // random mock level

        const cardHtml = `
            <div id="${cardId}" class="board-item wide" draggable="true" ondragstart="drag(event)">
                <span class="level-badge">LV: ${level}</span>
                <div class="add-btn-circle">+</div>
                <img src="https://ui-avatars.com/api/?name=${player}&background=random" class="player-avatar-large">
                <div class="player-info-mini">
                    <div class="player-name">${player}</div>
                    <div class="player-stats">0 นาที 0 เกม</div>
                </div>
            </div>
        `;

        container.insertAdjacentHTML('beforeend', cardHtml);
    });
}

/* Drag and Drop Logic */
function allowDrop(ev) {
    ev.preventDefault();
    // Optional: Add visual cue
    if (ev.target.closest('.board-column')) {
        ev.target.closest('.board-column').classList.add('drag-over');
    }
    if (ev.target.closest('.court-slot')) {
        ev.target.closest('.court-slot').classList.add('drag-over');
    }
}

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
    ev.target.classList.add('dragging');
}

function drop(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    const draggedElement = document.getElementById(data);

    // Identify targets
    const targetSlot = ev.target.closest('.court-slot');
    const targetColumn = ev.target.closest('.board-column');

    // Remove drag-over styling
    document.querySelectorAll('.board-column').forEach(col => col.classList.remove('drag-over'));
    document.querySelectorAll('.court-slot').forEach(slot => slot.classList.remove('drag-over'));

    if (draggedElement) {
        if (targetSlot) {
            // Drop into slot
            targetSlot.appendChild(draggedElement);
            ev.stopPropagation(); // Prevent bubbling
        } else if (targetColumn) {
            // Drop into column
            targetColumn.appendChild(draggedElement);
        }
        draggedElement.classList.remove('dragging');
    }
}

// Cleanup drag-over if left without dropping
document.addEventListener('dragleave', (ev) => {
    if (ev.target.closest('.board-column')) {
        ev.target.closest('.board-column').classList.remove('drag-over');
    }
    if (ev.target.closest('.court-slot')) {
        ev.target.closest('.court-slot').classList.remove('drag-over');
    }
});
