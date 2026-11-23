/**
 * ZROKK Café & Lounge - Interactive Script
 * Youth-friendly cozy social gaming café / hangout: Play • Eat • Chill • Connect
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Drawer
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const closeDrawerBtn = document.getElementById('closeDrawerBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerLinks = document.querySelectorAll('.drawer-item');

    if (hamburgerBtn && mobileDrawer) {
        hamburgerBtn.addEventListener('click', () => {
            mobileDrawer.classList.add('open');
        });
    }

    if (closeDrawerBtn && mobileDrawer) {
        closeDrawerBtn.addEventListener('click', () => {
            mobileDrawer.classList.remove('open');
        });
    }

    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileDrawer.classList.remove('open');
        });
    });

    // 2. Pricing & Rates Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const target = btn.getAttribute('data-tab');
            const targetPane = document.getElementById(target);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    // 3. Games Catalog Filtering
    const gameTabBtns = document.querySelectorAll('.game-tab-btn');
    const gameGroups = document.querySelectorAll('.games-group');

    gameTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            gameTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            gameGroups.forEach(group => {
                const groupCategory = group.getAttribute('data-group');
                if (category === 'all' || category === groupCategory) {
                    group.classList.remove('hidden');
                } else {
                    group.classList.add('hidden');
                }
            });
        });
    });

    // 4. Café Menu Filtering
    const filterBtns = document.querySelectorAll('.menu-filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 5. Toast Notifications
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    function showToast(msg) {
        if (!toast) return;
        toastMessage.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3200);
    }

    // 6. Cart / Snack Add-ons for Booking
    const selectedFoods = [];
    const addFoodBtns = document.querySelectorAll('.btn-add-food');

    addFoodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const foodName = btn.getAttribute('data-name');
            const foodPrice = parseInt(btn.getAttribute('data-price'), 10);
            
            selectedFoods.push({ name: foodName, price: foodPrice });
            btn.textContent = '✓ Added';
            btn.style.background = '#22c55e';
            btn.style.color = '#000';

            showToast(`Added ${foodName} (₹${foodPrice}) to your session!`);
            calculateBookingPrice();
        });
    });

    // 7. Pre-fill Booking Form from Zone / Plan / Game Buttons
    const selectZoneBtns = document.querySelectorAll('.select-zone-btn');
    const selectPlanBtns = document.querySelectorAll('.select-plan-btn');
    const selectGameBtns = document.querySelectorAll('.select-game-btn');
    const bookZoneSelect = document.getElementById('bookZone');
    const bookGameTitleInput = document.getElementById('bookGameTitle');

    function preselectAndScroll(zoneText, gameText = '') {
        if (bookGameTitleInput && gameText) {
            bookGameTitleInput.value = gameText;
        }

        if (bookZoneSelect && zoneText) {
            for (let i = 0; i < bookZoneSelect.options.length; i++) {
                const opt = bookZoneSelect.options[i];
                if (opt.value.toLowerCase().includes(zoneText.toLowerCase()) || 
                    zoneText.toLowerCase().includes(opt.value.toLowerCase().split(' ')[0])) {
                    bookZoneSelect.selectedIndex = i;
                    break;
                }
            }
        }

        calculateBookingPrice();

        const bookingSection = document.getElementById('booking');
        if (bookingSection) {
            bookingSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    selectZoneBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const zone = btn.getAttribute('data-zone') || '';
            preselectAndScroll(zone);
        });
    });

    selectPlanBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const plan = btn.getAttribute('data-plan') || '';
            preselectAndScroll(plan);
        });
    });

    selectGameBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const game = btn.getAttribute('data-game') || '';
            const zone = btn.getAttribute('data-zone') || '';
            preselectAndScroll(zone, game);
            showToast(`Selected "${game}" for your slot!`);
        });
    });

    // 8. Live Cost Calculation
    const bookPlayersSelect = document.getElementById('bookPlayers');
    const bookDurationSelect = document.getElementById('bookDuration');
    const summaryEstPrice = document.getElementById('summaryEstPrice');

    function calculateBookingPrice() {
        if (!bookZoneSelect || !summaryEstPrice) return;

        const selectedOption = bookZoneSelect.options[bookZoneSelect.selectedIndex];
        const baseRate = selectedOption ? parseInt(selectedOption.getAttribute('data-rate') || '0', 10) : 149;
        const duration = parseInt(bookDurationSelect ? bookDurationSelect.value : '1', 10) || 1;
        const players = parseInt(bookPlayersSelect ? bookPlayersSelect.value : '1', 10) || 1;

        let total = 0;

        if (selectedOption && (selectedOption.value.includes('Combo') || selectedOption.value.includes('Pass') || selectedOption.value.includes('Club'))) {
            total = baseRate;
        } else if (selectedOption && (selectedOption.value.includes('Indoor Games') || selectedOption.value.includes('Board Games'))) {
            // Per person rate
            total = baseRate * players;
        } else {
            // Hourly rate for consoles / pool
            total = baseRate * duration;
        }

        // Add snack items
        const snacksTotal = selectedFoods.reduce((acc, curr) => acc + curr.price, 0);
        const finalEst = total + snacksTotal;

        summaryEstPrice.textContent = `₹${finalEst}`;
        return finalEst;
    }

    if (bookZoneSelect) bookZoneSelect.addEventListener('change', calculateBookingPrice);
    if (bookPlayersSelect) bookPlayersSelect.addEventListener('change', calculateBookingPrice);
    if (bookDurationSelect) bookDurationSelect.addEventListener('change', calculateBookingPrice);

    // Initial default date to today
    const bookDateInput = document.getElementById('bookDate');
    if (bookDateInput) {
        const today = new Date().toISOString().split('T')[0];
        bookDateInput.value = today;
        bookDateInput.min = today;
    }

    // 9. Booking Form Submission -> WhatsApp Link
    const bookingForm = document.getElementById('slotBookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const zone = bookZoneSelect ? bookZoneSelect.value : 'Not Selected';
            const players = bookPlayersSelect ? bookPlayersSelect.value : '2';
            const date = bookDateInput ? bookDateInput.value : '';
            const time = document.getElementById('bookTime') ? document.getElementById('bookTime').value : '';
            const duration = bookDurationSelect ? `${bookDurationSelect.value} Hour(s)` : '1 Hour';
            const gameTitle = bookGameTitleInput ? (bookGameTitleInput.value || 'Any game') : 'Any game';
            const name = document.getElementById('userName') ? document.getElementById('userName').value : '';
            const phone = document.getElementById('userPhone') ? document.getElementById('userPhone').value : '';
            const estimatedTotal = calculateBookingPrice() || 149;

            let snacksSummary = 'None';
            if (selectedFoods.length > 0) {
                snacksSummary = selectedFoods.map(f => `${f.name} (₹${f.price})`).join(', ');
            }

            const message = 
`🎮 *ZROKK CAFÉ & LOUNGE - NEW BOOKING* 🎮
-----------------------------------------
👤 *Name:* ${name}
📱 *WhatsApp:* ${phone}
🕹️ *Station/Zone:* ${zone}
👥 *Number of Players:* ${players}
📅 *Date:* ${date}
⏰ *Time Slot:* ${time}
⏳ *Duration:* ${duration}
🎯 *Preferred Game:* ${gameTitle}
🍟 *Snack Add-ons:* ${snacksSummary}
💰 *Estimated Base Total:* ₹${estimatedTotal}
-----------------------------------------
Hey ZROKK team, please confirm my booking slot!`;

            const encodedMsg = encodeURIComponent(message);
            const waUrl = `https://wa.me/917014219703?text=${encodedMsg}`;

            // Open WhatsApp in new tab
            window.open(waUrl, '_blank');
            showToast('Opening WhatsApp to confirm your reservation!');
        });
    }

    // 10. Dynamic Live Open/Close Status
    const statusPill = document.getElementById('statusPill');
    if (statusPill) {
        const now = new Date();
        const currentHour = now.getHours();
        const isOpen = currentHour >= 11 && currentHour < 23; // 11 AM to 11 PM

        const indicator = statusPill.querySelector('.status-indicator');
        const text = statusPill.querySelector('.status-text');

        if (isOpen) {
            if (indicator) indicator.className = 'status-indicator live';
            if (text) text.textContent = 'Open Now (11 AM - 11 PM)';
        } else {
            if (indicator) {
                indicator.className = 'status-indicator';
                indicator.style.background = '#f59e0b';
                indicator.style.boxShadow = '0 0 10px #f59e0b';
            }
            if (text) text.textContent = 'Opens at 11 AM';
        }
    }

    // Run initial calculation
    calculateBookingPrice();
});
