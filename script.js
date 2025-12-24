document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    setupControls();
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
    const createBtns = document.querySelectorAll('.btn-primary');
    createBtns.forEach(btn => {
        if (btn.textContent.includes('Create New Game')) {
            btn.onclick = () => toggleGameBoard(true);
        }
    });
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
