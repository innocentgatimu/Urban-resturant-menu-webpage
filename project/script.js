// Cart state
let cart = [];
let orderConfirmed = false;
let booking = null;
let isLiquorOnlyOrder = false;
let currentCategory = 'All'; // Track current category

// M-PESA API Configuration
const MPESA_CONFIG = {
    consumerKey: 'DEMO_KEY',
    consumerSecret: 'DEMO_SECRET',
    shortcode: 'DEMO_SHORTCODE',
    passkey: 'DEMO_PASSKEY',
    callbackUrl: 'DEMO_CALLBACK',
    env: 'sandbox'
};

// Initialize the website
function initializeWebsite() {
    console.log('Initializing website...');
    
    // Check if required data is available
    if (typeof menuItems === 'undefined' || typeof staff === 'undefined' || typeof accommodations === 'undefined') {
        console.error('Required data is not loaded!');
        removeLoadingState();
        return;
    }
    
    console.log('Data available:', {
        menuItems: menuItems.length,
        staff: staff.length,
        accommodations: accommodations.length
    });
    
    // Reset booking state
    booking = null;
    
    // Initialize UI elements
    initializeUI();
    
    // Initialize data displays
    renderCategories();
    renderMenu(menuItems);
    renderStaff();
    renderAccommodationCategories();
    renderAccommodations();
    populateWaiterSelect();

    // Handle image loading
    handleImageLoading();

    // Initialize animations
    initializeAnimations();

    // Remove loading state after everything is initialized
    setTimeout(() => {
        removeLoadingState();
        // Ensure all grids are visible
        const grids = document.querySelectorAll('.menu-grid, .staff-grid, .accommodation-grid');
        grids.forEach(grid => {
            grid.style.display = 'grid';
            grid.style.opacity = '1';
            grid.style.visibility = 'visible';
            grid.style.position = 'relative';
            grid.style.zIndex = '1';
        });

        // Ensure all cards are visible
        const cards = document.querySelectorAll('.menu-item, .staff-card, .accommodation-item');
        cards.forEach(card => {
            card.style.display = 'block';
            card.style.opacity = '1';
            card.style.visibility = 'visible';
            card.style.position = 'relative';
            card.style.zIndex = '1';
        });
    }, 1000);
}

// Function to remove loading state
function removeLoadingState() {
    console.log('Removing loading state...');
    
    // Remove loading class from body
    document.body.classList.remove('loading');
    
    // Remove loading class from all images and ensure they're visible
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.classList.remove('loading');
        if (img.complete) {
            img.classList.add('loaded');
        }
        img.style.opacity = '1';
        img.style.visibility = 'visible';
        img.style.display = 'block';
    });
    
    // Add loaded class to body
    document.body.classList.add('loaded');
}

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing website...');
    initializeWebsite();
});

// Initialize UI elements
function initializeUI() {
    // Initialize cart modal display
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.style.display = 'none';
        modal.style.opacity = '0';
        modal.style.visibility = 'hidden';
        
        // Add scroll to top button for cart modal
        const cartScrollToTopButton = document.createElement('button');
        cartScrollToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
        cartScrollToTopButton.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 40px;
            height: 40px;
            background-color: #4CAF50;
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: none;
            z-index: 100001;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
        `;
        cartScrollToTopButton.onclick = function() {
            modal.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        };
        
        // Show scroll button when scrolling down
        modal.addEventListener('scroll', function() {
            if (modal.scrollTop > 300) {
                cartScrollToTopButton.style.display = 'block';
            } else {
                cartScrollToTopButton.style.display = 'none';
            }
        });
        
        document.body.appendChild(cartScrollToTopButton);
    }

    // Initialize booking modal display
    const bookingModal = document.getElementById('booking-modal');
    if (bookingModal) {
        bookingModal.style.display = 'none';
        bookingModal.style.opacity = '0';
        bookingModal.style.visibility = 'hidden';
        // Reset any existing booking data
        booking = null;
    }

    // Initialize cart count
    updateCartCount();
}

// Render category filters
function renderCategories() {
    const categories = ['All', ...new Set(menuItems.map(item => item.category))];
    const categoryFilter = document.getElementById('category-filter');
    if (!categoryFilter) {
        console.error('Category filter element not found');
        return;
    }
    
    categoryFilter.innerHTML = categories.map(category => `
        <button onclick="filterMenu('${category}')" class="${category === 'All' ? 'active' : ''}">
            ${category}
        </button>
    `).join('');
}

// Filter menu items
function filterMenu(category) {
    currentCategory = category; // Update current category
    const buttons = document.querySelectorAll('#category-filter button');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === category) btn.classList.add('active');
    });

    const filteredItems = category === 'All' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);
    
    renderMenu(filteredItems);
}

// Render menu items
function renderMenu(items = null) {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) {
        console.error('Menu grid element not found');
        return;
    }
    
    try {
        menuGrid.innerHTML = '';

        // If no items provided, filter based on current category
        if (!items) {
            items = currentCategory === 'All' 
                ? menuItems 
                : menuItems.filter(item => item.category === currentCategory);
        }

        if (!items || items.length === 0) {
            menuGrid.innerHTML = '<p class="no-items">No menu items available</p>';
            return;
        }

        const fragment = document.createDocumentFragment();
        
        items.forEach(item => {
            const cartItem = cart.find(cartItem => cartItem.id === item.id);
            const currentQuantity = cartItem ? cartItem.quantity : 0;
            
            const div = document.createElement('div');
            div.className = 'menu-item';
            div.setAttribute('data-id', item.id);
            div.style.display = 'block';
            div.style.opacity = '1';
            div.style.visibility = 'visible';
            div.style.position = 'relative';
            div.style.zIndex = '1';
            
            div.innerHTML = `
                <img src="${item.image || 'images/placeholder.jpg'}" 
                     alt="${item.name}" 
                     loading="lazy" 
                     onerror="console.error('Failed to load image:', this.src); this.src='images/placeholder.jpg'"
                     onload="console.log('Successfully loaded image:', this.src)">
                <div class="menu-item-content">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="menu-item-footer">
                        <span class="price">KSH ${item.price.toFixed(2)}</span>
                        <div class="quantity-controls">
                            <button onclick="updateQuantity('${item.id}', ${currentQuantity - 1})">-</button>
                            <span>${currentQuantity}</span>
                            <button onclick="updateQuantity('${item.id}', ${currentQuantity + 1})">+</button>
                        </div>
                        <button onclick="addToCart('${item.id}')" class="add-to-cart-btn">Add to Order</button>
                    </div>
                </div>
            `;
            fragment.appendChild(div);
        });
        
        menuGrid.appendChild(fragment);
    } catch (error) {
        console.error('Error rendering menu:', error);
        menuGrid.innerHTML = '<p class="error-message">Error loading menu items</p>';
    }
}

// Render staff section
function renderStaff() {
    const staffGrid = document.getElementById('staff-grid');
    if (!staffGrid) {
        console.error('Staff grid element not found');
        return;
    }
    
    try {
        staffGrid.innerHTML = '';
        
        if (!staff || staff.length === 0) {
            staffGrid.innerHTML = '<p class="no-items">No staff information available</p>';
            return;
        }
        
        const fragment = document.createDocumentFragment();
        
        staff.forEach(member => {
            const div = document.createElement('div');
            div.className = 'staff-card';
            div.innerHTML = `
                <img src="${member.image || 'images/placeholder.jpg'}" alt="${member.name}" loading="lazy" onerror="this.src='images/placeholder.jpg'">
                <h3>${member.name}</h3>
                <p class="role">${member.role.charAt(0).toUpperCase() + member.role.slice(1)}</p>
                <p class="qualification">${member.qualification}</p>
                <p class="experience">${member.experience}</p>
            `;
            fragment.appendChild(div);
        });
        
        staffGrid.appendChild(fragment);
    } catch (error) {
        console.error('Error rendering staff:', error);
        staffGrid.innerHTML = '<p class="error-message">Error loading staff information</p>';
    }
}

// Populate waiter select dropdown
function populateWaiterSelect() {
    const waiterSelect = document.getElementById('waiter-select');
    const waiters = staff.filter(member => member.role === 'waiter');
    
    waiters.forEach(waiter => {
        const option = document.createElement('option');
        option.value = waiter.id;
        option.textContent = waiter.name;
        waiterSelect.appendChild(option);
    });
}

// Cart functions
function addToCart(itemId) {
    const item = menuItems.find(item => item.id === itemId);
    if (!item) return;

    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    // Check if all items in cart are liquor
    isLiquorOnlyOrder = cart.length > 0 && cart.every(item => item.category === 'Liquor');

    updateCartCount();
    renderCart();
    renderMenu(); // Re-render menu to update quantity displays

    // Find and update the button appearance
    const menuItem = document.querySelector(`.menu-item[data-id="${itemId}"]`);
    if (menuItem) {
        const button = menuItem.querySelector('.add-to-cart-btn');
        if (button) {
            // Store original button content
            const originalContent = button.innerHTML;
            
            // Update button appearance using CSS classes
            button.classList.add('success');
            button.innerHTML = '<i class="fas fa-check"></i> Added';
            
            // Disable button temporarily to prevent multiple clicks
            button.disabled = true;
            
            // Reset button after 2 seconds
            setTimeout(() => {
                button.classList.remove('success');
                button.innerHTML = originalContent;
                button.disabled = false;
            }, 2000);
        }
    }
}

function removeFromCart(itemId) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        cart = cart.filter(item => item.id !== itemId);
        // Update liquor-only status
        isLiquorOnlyOrder = cart.length > 0 && cart.every(item => item.category === 'Liquor');
        updateCartCount();
        renderCart();
        renderMenu(); // Re-render menu to update quantity displays
        showNotification(`Removed ${item.name} from cart`);
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

function calculateTotal() {
    return cart.reduce((sum, item) => {
        if (item.type === 'accommodation') {
            return sum + (item.price * item.nights);
        }
        return sum + (item.price * item.quantity);
    }, 0);
}

// Cart modal functions
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    if (modal.style.display === 'none' || !modal.style.display) {
        modal.style.display = 'block';
        modal.style.opacity = '1';
        modal.style.visibility = 'visible';
        renderCart();
    } else {
        modal.style.display = 'none';
        modal.style.opacity = '0';
        modal.style.visibility = 'hidden';
    }
}

// Optimize cart rendering
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');
    
    if (!cartItems || !cartTotal || !cartCount) return;
    
    cartItems.innerHTML = '';
    let total = 0;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = 'KSH 0';
        cartCount.textContent = '0';
        return;
    }
    
    const fragment = document.createDocumentFragment();
    
    cart.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        
        if (item.type === 'accommodation') {
            itemElement.innerHTML = `
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>Check-in: ${item.checkIn}</p>
                    <p>Check-out: ${item.checkOut}</p>
                    <p>Guests: ${item.guests}</p>
                    <p>Price: KSH ${item.price}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="cancel-button" onclick="cancelBooking(${index})">Cancel</button>
                </div>
            `;
        } else {
            itemElement.innerHTML = `
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>Price: KSH ${item.price}</p>
                    <div class="quantity-controls">
                        <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <div class="cart-item-actions">
                    <button class="remove-button" onclick="removeFromCart('${item.id}')">Remove</button>
                </div>
            `;
        }
        
        fragment.appendChild(itemElement);
        total += item.price * (item.quantity || 1);
    });
    
    cartItems.appendChild(fragment);
    cartTotal.textContent = `KSH ${total.toFixed(2)}`;
    cartCount.textContent = cart.length;
}

function updateQuantity(itemId, newQuantity) {
    if (newQuantity < 0) {
        removeFromCart(itemId);
        return;
    }

    const item = menuItems.find(item => item.id === itemId);
    if (!item) return;

    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (newQuantity === 0) {
        removeFromCart(itemId);
    } else if (existingItem) {
        existingItem.quantity = newQuantity;
    } else {
        cart.push({ ...item, quantity: newQuantity });
    }

    updateCartCount();
    renderCart();
    renderMenu(); // Re-render menu to update quantity displays
    showNotification(`Updated ${item.name} quantity to ${newQuantity}`);
}

// Order functions
function updateLocationLabel() {
    const locationType = document.getElementById('location-type').value;
    const locationLabel = document.getElementById('location-label');
    const locationInput = document.getElementById('customer-location');
    
    if (locationType === 'table') {
        locationLabel.textContent = 'Table Number:';
        locationInput.placeholder = 'Enter table number';
    } else if (locationType === 'room') {
        locationLabel.textContent = 'Room Number:';
        locationInput.placeholder = 'Enter room number';
    } else {
        locationLabel.textContent = 'Location Number:';
        locationInput.placeholder = 'Enter location number';
    }
}

function confirmOrder() {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }

    // Get customer details
    const customerName = document.getElementById('customer-name').value;
    const customerPhone = document.getElementById('customer-phone').value;
    const locationType = document.getElementById('location-type').value;
    const customerLocation = document.getElementById('customer-location').value;
    const specialInstructions = document.getElementById('special-instructions').value;

    // Validate required fields
    if (!customerName || !customerPhone || !locationType || !customerLocation) {
        showNotification('Please fill in all required customer details', 'error');
        return;
    }

    let orderSummary = 'Order Summary:\n\n';
    orderSummary += 'Customer Details:\n';
    orderSummary += `Name: ${customerName}\n`;
    orderSummary += `Phone: ${customerPhone}\n`;
    orderSummary += `${locationType === 'table' ? 'Table' : 'Room'} Number: ${customerLocation}\n`;
    if (specialInstructions) {
        orderSummary += `Special Instructions: ${specialInstructions}\n`;
    }
    orderSummary += '\nOrder Items:\n\n';

    let total = 0;

    cart.forEach(item => {
        if (item.type === 'accommodation') {
            orderSummary += `${item.name}\n`;
            orderSummary += `Check-in: ${item.checkIn}\n`;
            orderSummary += `Check-out: ${item.checkOut}\n`;
            orderSummary += `Guests: ${item.guests}\n`;
            orderSummary += `Price: KSH ${item.price}\n\n`;
        } else {
            orderSummary += `${item.name} x ${item.quantity}\n`;
            orderSummary += `Price: KSH ${item.price}\n`;
            orderSummary += `Subtotal: KSH ${(item.price * item.quantity).toFixed(2)}\n\n`;
        }
        total += item.price * (item.quantity || 1);
    });

    orderSummary += `Total Amount: KSH ${total.toFixed(2)}`;

    if (confirm(orderSummary + '\n\nProceed with payment?')) {
        processPayment();
    }
}

// Process payment with M-PESA integration
async function processPayment() {
    try {
        // Get customer details
        const customerDetails = {
            name: document.getElementById('customer-name').value,
            phone: document.getElementById('customer-phone').value,
            locationType: document.getElementById('location-type').value,
            location: document.getElementById('customer-location').value,
            specialInstructions: document.getElementById('special-instructions').value
        };

        // Validate customer details
        if (!customerDetails.name || !customerDetails.phone || !customerDetails.locationType || !customerDetails.location) {
            showNotification('Please fill in all required customer details', 'error');
            return;
        }
        
        // Show payment options modal
        const paymentOptions = document.createElement('div');
        paymentOptions.className = 'payment-options-modal';
        paymentOptions.innerHTML = `
            <div class="payment-options-content">
                <h3>Select Payment Method</h3>
                <div class="payment-methods">
                    <button onclick="handleMPESAPayment()" class="payment-method-btn">
                        <i class="fas fa-mobile-alt"></i> Pay with M-PESA
                    </button>
                    <button onclick="handleCashPayment()" class="payment-method-btn">
                        <i class="fas fa-money-bill-wave"></i> Pay with Cash
                    </button>
                </div>
                <button onclick="this.parentElement.parentElement.remove()" class="close-btn">Cancel</button>
            </div>
        `;
        document.body.appendChild(paymentOptions);
        
    } catch (error) {
        console.error('Payment processing error:', error);
        showNotification('An error occurred during payment processing. Please try again or contact support.', 'error');
    }
}

async function handleMPESAPayment() {
    try {
        // Remove the payment options modal
        const paymentOptions = document.querySelector('.payment-options-modal');
        if (paymentOptions) paymentOptions.remove();

        // Show phone number input modal
        const phoneModal = document.createElement('div');
        phoneModal.className = 'payment-options-modal';
        phoneModal.innerHTML = `
            <div class="payment-options-content">
                <h3>Enter M-PESA Phone Number</h3>
                <p>Please enter your M-PESA registered phone number to proceed with payment.</p>
                <div class="form-group" style="margin: 20px 0;">
                    <input type="tel" id="mpesa-phone" placeholder="e.g., 0703161176" required>
                    <small style="display: block; margin-top: 5px; color: #666;">Format: 0703161176</small>
                </div>
                <button onclick="processMPESAPayment()" class="payment-method-btn">
                    <i class="fas fa-mobile-alt"></i> Continue to Payment
                </button>
                <button onclick="this.parentElement.parentElement.remove()" class="close-btn">Cancel</button>
            </div>
        `;
        document.body.appendChild(phoneModal);
    } catch (error) {
        console.error('Error in handleMPESAPayment:', error);
        showNotification('An error occurred while processing M-PESA payment. Please try again.', 'error');
    }
}

function handleCashPayment() {
    const paymentOptions = document.querySelector('.payment-options-modal');
    if (paymentOptions) paymentOptions.remove();

    // Get waiter information
    const waiterId = document.getElementById('waiter-select').value;
    const waiter = staff.find(member => member.id === waiterId);
    
    if (!waiter) {
        showNotification('Please select a waiter to process your cash payment', 'error');
        return;
    }

    // Show detailed instructions for cash payment
    const instructions = `
        Your order will be handled by ${waiter.name}.
        
        Please follow these steps:
        1. Wait for ${waiter.name} to serve your order
        2. When they bring your bill, hand over the cash payment to them
        3. They will process your payment and provide you with a receipt
        
        Total Amount to Pay: KSH ${calculateTotal().toFixed(2)}
    `;

    // Show instructions in a modal
    const instructionsModal = document.createElement('div');
    instructionsModal.className = 'payment-options-modal';
    instructionsModal.innerHTML = `
        <div class="payment-options-content">
            <h3>Cash Payment Instructions</h3>
            <div style="text-align: left; margin: 20px 0; line-height: 1.6;">
                ${instructions.split('\n').map(line => `<p>${line}</p>`).join('')}
            </div>
            <button onclick="completeCashPayment()" class="payment-method-btn">
                <i class="fas fa-check"></i> I Understand
            </button>
            <button onclick="this.parentElement.parentElement.remove()" class="close-btn">Cancel</button>
        </div>
    `;
    document.body.appendChild(instructionsModal);
}

function completeCashPayment() {
    // Clear cart and update UI
    cart = [];
    updateCartCount();
    renderCart();
    
    // Close all modals
    const cartModal = document.getElementById('cart-modal');
    if (cartModal) {
        cartModal.style.display = 'none';
        cartModal.style.opacity = '0';
        cartModal.style.visibility = 'hidden';
    }
    
    // Remove any payment modals
    const paymentModals = document.querySelectorAll('.payment-options-modal');
    paymentModals.forEach(modal => modal.remove());
    
    // Reset customer form
    const customerForm = document.getElementById('customer-form');
    if (customerForm) {
        customerForm.reset();
    }
    
    // Show success message
    showNotification('Order placed successfully!', 'success');
    
    // Force immediate redirection
    window.location.replace('index.html');
}

function completeOrder() {
    // Reset cart
    cart = [];
    updateCartCount();
    renderCart();
    
    // Close the cart modal
    const cartModal = document.getElementById('cart-modal');
    if (cartModal) {
        cartModal.style.display = 'none';
        cartModal.style.opacity = '0';
        cartModal.style.visibility = 'hidden';
    }
    
    // Remove any payment modals
    const paymentModals = document.querySelectorAll('.payment-options-modal');
    paymentModals.forEach(modal => modal.remove());
    
    // Reset the customer form
    const customerForm = document.getElementById('customer-form');
    if (customerForm) {
        customerForm.reset();
    }
    
    // Hide the payment button
    const paymentButton = document.getElementById('payment-button');
    if (paymentButton) {
        paymentButton.style.display = 'none';
    }
    
    // Show success notification
    showNotification('Order completed successfully!', 'success');
    
    // Reset liquor-only status
    isLiquorOnlyOrder = false;
    
    // Force immediate redirection to home page
    window.location.replace('index.html');
}

// Utility functions
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Render accommodation categories
function renderAccommodationCategories() {
    console.log('Rendering accommodation categories...');
    const categories = ['all', 'standard', 'deluxe', 'suite'];
    const categoryFilter = document.querySelector('.accommodation-categories');
    if (!categoryFilter) {
        console.error('Accommodation categories element not found');
        return;
    }
    
    categoryFilter.innerHTML = ''; // Clear existing categories
    
    categories.forEach(category => {
        const button = document.createElement('button');
        button.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        button.onclick = () => filterAccommodations(category);
        if (category === 'all') button.classList.add('active');
        categoryFilter.appendChild(button);
    });
}

// Filter accommodations by category
function filterAccommodations(category) {
    console.log('Filtering accommodations by category:', category);
    const buttons = document.querySelectorAll('.accommodation-categories button');
    if (!buttons) {
        console.error('Accommodation category buttons not found');
        return;
    }
    
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase() === category) btn.classList.add('active');
    });

    const filteredItems = category === 'all' 
        ? accommodations 
        : accommodations.filter(item => item.category === category);
    
    renderAccommodations(filteredItems);
}

// Render accommodations
function renderAccommodations(items = accommodations) {
    const accommodationGrid = document.getElementById('accommodation-grid');
    if (!accommodationGrid) {
        console.error('Accommodation grid element not found');
        return;
    }
    
    try {
        accommodationGrid.innerHTML = '';

        if (!items || items.length === 0) {
            accommodationGrid.innerHTML = '<p class="no-items">No accommodations available</p>';
            return;
        }

        const fragment = document.createDocumentFragment();
        
        items.forEach(item => {
            const div = document.createElement('div');
            div.className = 'accommodation-item';
            div.innerHTML = `
                <img src="${item.image || 'images/placeholder.jpg'}" alt="${item.name}" loading="lazy" onerror="this.src='images/placeholder.jpg'">
                <div class="accommodation-item-content">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="accommodation-item-footer">
                        <span class="price">KSH ${item.price}/night</span>
                        <button onclick="addToAccommodationCart('${item.id}')">Book Now</button>
                    </div>
                </div>
            `;
            fragment.appendChild(div);
        });
        
        accommodationGrid.appendChild(fragment);
    } catch (error) {
        console.error('Error rendering accommodations:', error);
        accommodationGrid.innerHTML = '<p class="error-message">Error loading accommodations</p>';
    }
}

// Add accommodation to cart
function addToAccommodationCart(roomId) {
    console.log('Starting addToAccommodationCart function...');
    console.log('Room ID:', roomId);
    
    const room = accommodations.find(item => item.id === roomId);
    if (!room) {
        console.error('Room not found:', roomId);
        showNotification('Error: Room not found', 'error');
        return;
    }

    console.log('Found room:', room);

    const booking = {
        id: room.id,
        name: room.name,
        price: room.price,
        type: 'accommodation',
        checkIn: null,
        checkOut: null,
        nights: 0,
        guests: 1,
        roomNumber: null,
        totalPrice: 0
    };

    console.log('Created booking object:', booking);
    
    // Force the modal to be visible
    const modal = document.getElementById('booking-modal');
    if (modal) {
        console.log('Modal element found, adding show class');
        modal.classList.add('show');
        modal.style.display = 'block';
        modal.style.opacity = '1';
        modal.style.visibility = 'visible';
    } else {
        console.error('Modal element not found!');
    }
    
    showBookingModal(booking);
}

// Show booking modal
function showBookingModal(bookingData) {
    console.log('Starting showBookingModal function...');
    console.log('Booking data received:', bookingData);
    
    const modal = document.getElementById('booking-modal');
    if (!modal) {
        console.error('Booking modal element not found');
        return;
    }

    // Only show modal if we have booking data
    if (!bookingData) {
        console.error('No booking data provided');
        return;
    }

    booking = bookingData;
    console.log('Global booking variable updated:', booking);
    
    // Show modal with smooth transition
    modal.classList.add('show');
    
    // Set up date change handlers
    const checkIn = document.getElementById('check-in');
    const checkOut = document.getElementById('check-out');
    if (checkIn && checkOut) {
        checkIn.min = new Date().toISOString().split('T')[0];
        checkIn.onchange = updateBookingSummary;
        checkOut.onchange = updateBookingSummary;
        console.log('Date input handlers set up');
    } else {
        console.error('Date input elements not found');
    }

    // Set up form submission
    const form = document.getElementById('booking-form');
    if (form) {
        console.log('Setting up form submission handler...');
        
        // Remove any existing event listeners
        const oldHandler = form.onsubmit;
        if (oldHandler) {
            form.removeEventListener('submit', oldHandler);
        }
        
        // Add new event listener
        form.onsubmit = function(e) {
            console.log('Form submit event triggered');
            e.preventDefault();
            e.stopPropagation();
            console.log('Form submission prevented, handling booking...');
            handleBooking(booking);
            return false;
        };
        
        console.log('Form submission handler set up successfully');
    } else {
        console.error('Booking form element not found');
    }
}

function updateBookingSummary() {
    if (!booking) return;
    
    const checkIn = document.getElementById('check-in');
    const checkOut = document.getElementById('check-out');
    const guests = document.getElementById('guests');
    
    if (checkIn.value && checkOut.value) {
        const start = new Date(checkIn.value);
        const end = new Date(checkOut.value);
        const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        
        if (nights > 0) {
            const totalPrice = nights * booking.price;
            const summaryElement = document.getElementById('booking-summary');
            if (summaryElement) {
                summaryElement.innerHTML = `
                    <p>Number of nights: ${nights}</p>
                    <p>Price per night: KSH ${booking.price.toFixed(2)}</p>
                    <p>Total price: KSH ${totalPrice.toFixed(2)}</p>
                `;
            }
        }
    }
}

function handleBooking(booking) {
    console.log('Starting handleBooking function...');
    console.log('Current booking data:', booking);
    
    if (!booking) {
        console.error('No booking data provided to handleBooking');
        showNotification('Error: No booking data available', 'error');
        return;
    }
    
    const checkIn = document.getElementById('check-in')?.value;
    const checkOut = document.getElementById('check-out')?.value;
    const guests = document.getElementById('guests')?.value;

    console.log('Form values:', { checkIn, checkOut, guests });

    // Validate required fields
    if (!checkIn || !checkOut || !guests) {
        console.error('Missing required fields:', { checkIn, checkOut, guests });
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Validate dates
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    console.log('Date validation:', {
        start: start.toISOString(),
        end: end.toISOString(),
        today: today.toISOString()
    });

    if (start < today) {
        console.error('Invalid check-in date:', start);
        showNotification('Check-in date cannot be in the past', 'error');
        return;
    }

    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    console.log('Calculated nights:', nights);

    if (nights <= 0) {
        console.error('Invalid number of nights:', nights);
        showNotification('Check-out date must be after check-in date', 'error');
        return;
    }

    // Generate a random room number based on room type
    let roomNumber;
    switch(booking.id) {
        case 'standard':
            roomNumber = Math.floor(Math.random() * (100 - 1) + 1);
            break;
        case 'deluxe':
            roomNumber = Math.floor(Math.random() * (200 - 100) + 100);
            break;
        case 'suite':
            roomNumber = Math.floor(Math.random() * (300 - 200) + 200);
            break;
        default:
            roomNumber = Math.floor(Math.random() * 100) + 1;
    }

    console.log('Generated room number:', roomNumber);

    // Update booking data
    booking.checkIn = checkIn;
    booking.checkOut = checkOut;
    booking.nights = nights;
    booking.guests = parseInt(guests);
    booking.totalPrice = nights * booking.price;
    booking.roomNumber = roomNumber;

    console.log('Updated booking data:', booking);

    // Close the booking modal
    const bookingModal = document.getElementById('booking-modal');
    if (bookingModal) {
        console.log('Closing booking modal...');
        bookingModal.classList.remove('show');
    } else {
        console.error('Booking modal element not found');
    }

    // Show payment options modal
    console.log('Creating payment options modal...');
    const paymentModal = document.createElement('div');
    paymentModal.className = 'payment-options-modal';
    paymentModal.innerHTML = `
        <div class="payment-options-content">
            <h3>Complete Your Booking</h3>
            <div class="booking-details">
                <p><strong>Room Type:</strong> ${booking.name}</p>
                <p><strong>Room Number:</strong> ${roomNumber}</p>
                <p><strong>Check-in:</strong> ${checkIn}</p>
                <p><strong>Check-out:</strong> ${checkOut}</p>
                <p><strong>Guests:</strong> ${guests}</p>
                <p><strong>Total Price:</strong> KSH ${booking.totalPrice.toFixed(2)}</p>
            </div>
            <div class="payment-methods">
                <button onclick="handleRoomMPESAPayment(${JSON.stringify(booking).replace(/"/g, '&quot;')})" class="payment-method-btn">
                    <i class="fas fa-mobile-alt"></i> Pay with M-PESA
                </button>
                <button onclick="handleRoomCashPayment(${JSON.stringify(booking).replace(/"/g, '&quot;')})" class="payment-method-btn">
                    <i class="fas fa-money-bill-wave"></i> Pay with Cash
                </button>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" class="close-btn">Cancel</button>
        </div>
    `;
    document.body.appendChild(paymentModal);
    console.log('Payment options modal added to DOM');
}

async function handleRoomMPESAPayment(booking) {
    const paymentModal = document.querySelector('.payment-options-modal');
    if (paymentModal) paymentModal.remove();

    // Show phone number input modal
    const phoneModal = document.createElement('div');
    phoneModal.className = 'payment-options-modal';
    phoneModal.innerHTML = `
        <div class="payment-options-content">
            <h3>Enter Phone Number</h3>
            <p>Please enter your M-PESA registered phone number to proceed with payment.</p>
            <div class="form-group" style="margin: 20px 0;">
                <input type="tel" id="mpesa-phone" placeholder="e.g., 254712345678" required>
                <small style="display: block; margin-top: 5px; color: #666;">Format: 254712345678</small>
            </div>
            <button onclick="processMPESAPayment(${JSON.stringify(booking).replace(/"/g, '&quot;')})" class="payment-method-btn">
                <i class="fas fa-mobile-alt"></i> Continue to Payment
            </button>
            <button onclick="this.parentElement.parentElement.remove()" class="close-btn">Cancel</button>
        </div>
    `;
    document.body.appendChild(phoneModal);
}

function handleRoomCashPayment(booking) {
    const paymentModal = document.querySelector('.payment-options-modal');
    if (paymentModal) paymentModal.remove();

    // Check if customer name exists in the booking form
    let customerName = document.getElementById('customer-name')?.value;
    
    // If no customer name exists, show a modal to collect it
    if (!customerName) {
        const nameModal = document.createElement('div');
        nameModal.className = 'payment-options-modal';
        nameModal.innerHTML = `
            <div class="payment-options-content">
                <h3>Enter Your Name</h3>
                <p>Please enter your name to proceed with the cash payment.</p>
                <div class="form-group" style="margin: 20px 0;">
                    <input type="text" id="cash-customer-name" placeholder="Enter your full name" required>
                </div>
                <button onclick="processCashPayment(${JSON.stringify(booking)})" class="payment-method-btn">
                    <i class="fas fa-money-bill-wave"></i> Continue to Payment
                </button>
                <button onclick="this.parentElement.parentElement.remove()" class="close-btn">Cancel</button>
            </div>
        `;
        document.body.appendChild(nameModal);
        return;
    }

    // Process the cash payment with the existing customer name
    processCashPayment(booking, customerName);
}

function processCashPayment(booking, customerName) {
    // Get front desk staff information
    const frontDeskStaff = staff.find(member => member.role === 'front desk');
    
    // Show detailed instructions for cash payment
    const instructions = `
        Dear ${customerName},
        
        ${frontDeskStaff ? `Your booking will be handled by ${frontDeskStaff.name} at the front desk.` : 'Please proceed to the front desk for payment processing.'}
        
        Please follow these steps:
        1. Proceed to the front desk
        ${frontDeskStaff ? `2. Inform ${frontDeskStaff.name} about your booking` : '2. Inform the staff about your booking'}
        3. Hand over the cash payment
        4. You will receive a receipt and room key
        
        Booking Details:
        Room Type: ${booking.name}
        Room Number: ${booking.roomNumber}
        Check-in: ${booking.checkIn}
        Check-out: ${booking.checkOut}
        Guests: ${booking.guests}
        Total Amount to Pay: KSH ${booking.totalPrice.toFixed(2)}
    `;

    // Show instructions in a modal
    const instructionsModal = document.createElement('div');
    instructionsModal.className = 'payment-options-modal';
    instructionsModal.innerHTML = `
        <div class="payment-options-content">
            <h3>Cash Payment Instructions</h3>
            <div style="text-align: left; margin: 20px 0; line-height: 1.6;">
                ${instructions.split('\n').map(line => `<p>${line}</p>`).join('')}
            </div>
            <button onclick="this.parentElement.parentElement.remove(); confirmRoomBooking(${JSON.stringify(booking).replace(/"/g, '&quot;')});" class="payment-method-btn">
                <i class="fas fa-check"></i> I Understand
            </button>
            <button onclick="this.parentElement.parentElement.remove()" class="close-btn">Cancel</button>
        </div>
    `;
    document.body.appendChild(instructionsModal);
}

function confirmRoomBooking(booking) {
    console.log('Confirming room booking:', booking);
    
    // Add to cart and show confirmation
    cart.push(booking);
    console.log('Added booking to cart:', cart);
    
    updateCartCount();
    renderCart();

    // Show booking confirmation with room details
    const confirmationMessage = `
        Booking Confirmed!
        
        Room Details:
        Room Type: ${booking.name}
        Room Number: ${booking.roomNumber}
        Check-in: ${booking.checkIn}
        Check-out: ${booking.checkOut}
        Guests: ${booking.guests}
        Total Price: KSH ${booking.totalPrice.toFixed(2)}
        
        A staff member will escort you to your room upon arrival.
    `;

    // Create and show confirmation modal
    const confirmationModal = document.createElement('div');
    confirmationModal.className = 'payment-options-modal';
    confirmationModal.innerHTML = `
        <div class="payment-options-content">
            <h3>Booking Confirmation</h3>
            <div style="text-align: left; margin: 20px 0; line-height: 1.6; white-space: pre-line;">
                ${confirmationMessage}
            </div>
            <button onclick="this.parentElement.parentElement.remove()" class="payment-method-btn">
                <i class="fas fa-check"></i> Close
            </button>
        </div>
    `;
    document.body.appendChild(confirmationModal);

    showNotification(`Room ${booking.roomNumber} booked successfully!`, 'success');
}

function toggleBookingModal() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        if (modal.classList.contains('show')) {
            modal.classList.remove('show');
            // Reset booking data when closing
            booking = null;
        } else {
            // Only show if we have booking data
            if (booking) {
                modal.classList.add('show');
            }
        }
    }
}

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Rating form submission
function submitRating(event) {
    event.preventDefault();
    const form = event.target;
    const ratingMessage = document.getElementById('ratingMessage');
    
    // Show thank you message
    ratingMessage.style.display = 'block';
    ratingMessage.innerHTML = `
        <div class="thank-you-content">
            <h2>Thank You!</h2>
            <p>Your rating has been submitted successfully.</p>
            <p>We appreciate your feedback!</p>
            <button class="rate-again-btn" onclick="resetRatingForm()">Rate Again</button>
        </div>
    `;
    
    // Hide the form
    form.style.display = 'none';
}

function resetRatingForm() {
    const form = document.getElementById('ratingForm');
    const ratingMessage = document.getElementById('ratingMessage');
    
    form.reset();
    form.style.display = 'block';
    ratingMessage.style.display = 'none';
}

// Optimize image loading
function handleImageLoading() {
    console.log('Handling image loading...');
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Add loading class
        img.classList.add('loading');
        
        // Use lazy loading for better performance
        img.loading = 'lazy';
        
        // Handle successful load
        img.onload = function() {
            console.log('Image loaded successfully:', this.src);
            this.classList.remove('loading');
            this.classList.add('loaded');
        };
        
        // Handle load error
        img.onerror = function() {
            console.error('Failed to load image:', this.src);
            this.classList.remove('loading');
            this.classList.add('error');
            this.src = 'images/placeholder.jpg';
        };
    });
}

// Add cancellation functionality
function cancelBooking(index) {
    const booking = cart[index];
    if (!booking || booking.type !== 'accommodation') {
        showNotification('Booking not found', 'error');
        return;
    }

    // Show confirmation dialog with booking details
    const confirmMessage = `Are you sure you want to cancel your booking for ${booking.name}?\n\nCheck-in: ${booking.checkIn}\nCheck-out: ${booking.checkOut}\nGuests: ${booking.guests}\nTotal: KSH ${booking.totalPrice}`;
    
    if (confirm(confirmMessage)) {
        // Remove the booking from the cart
        cart.splice(index, 1);
        updateCartCount();
        renderCart();
        showNotification('Booking cancelled successfully', 'success');
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    const navLinks = document.querySelector('.nav-links');
    const menuButton = document.querySelector('.menu-button');
    
    if (!navLinks.contains(e.target) && !menuButton.contains(e.target)) {
        navLinks.classList.remove('active');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        navLinks.classList.remove('active');
    });
});

// Add smooth scroll animation
function smoothScroll(target, duration = 1000) {
    const targetElement = document.querySelector(target);
    if (!targetElement) return;

    const targetPosition = targetElement.getBoundingClientRect().top;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}

// Add parallax effect to hero section
function initParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    });
}

// Add reveal animation for elements as they come into view
function initRevealAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.menu-item, .staff-card, .accommodation-item').forEach(el => {
        observer.observe(el);
    });
}

// Add typing effect to hero text
function initTypingEffect() {
    const heroText = document.querySelector('.hero p');
    if (!heroText) return;

    const text = heroText.textContent;
    heroText.textContent = '';
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            heroText.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }

    typeWriter();
}

// Initialize all animations
function initializeAnimations() {
    initParallax();
    initRevealAnimation();
    initTypingEffect();
}

function completeMPESAPayment(bookingDataStr = null) {
    try {
        let bookingData = null;
        if (bookingDataStr) {
            try {
                bookingData = typeof bookingDataStr === 'string' ? JSON.parse(bookingDataStr) : bookingDataStr;
            } catch (e) {
                console.error('Error parsing booking data:', e);
                showNotification('Error processing booking data', 'error');
                return;
            }
        }

        // Remove the M-PESA prompt modal
        const mpesaPrompt = document.querySelector('.payment-options-modal');
        if (mpesaPrompt) mpesaPrompt.remove();

        // Calculate total amount
        const totalAmount = bookingData ? bookingData.totalPrice : calculateTotal();

        // Show success message
        const successModal = document.createElement('div');
        successModal.className = 'payment-options-modal';
        successModal.innerHTML = `
            <div class="payment-options-content">
                <h3>Payment Successful!</h3>
                <div style="text-align: left; margin: 20px 0; line-height: 1.6;">
                    <p>Your M-PESA payment has been processed successfully.</p>
                    <p>Transaction Details:</p>
                    <ul style="text-align: left; margin: 15px 0;">
                        <li>Amount: KSH ${totalAmount.toFixed(2)}</li>
                        <li>Status: Completed</li>
                        <li>Date: ${new Date().toLocaleString()}</li>
                        ${bookingData ? `
                            <li>Room: ${bookingData.name}</li>
                            <li>Check-in: ${bookingData.checkIn}</li>
                            <li>Check-out: ${bookingData.checkOut}</li>
                            <li>Guests: ${bookingData.guests}</li>
                        ` : ''}
                    </ul>
                </div>
                <button onclick="finalizeMPESAPayment(${bookingData ? JSON.stringify(bookingData).replace(/"/g, '&quot;') : ''})" class="payment-method-btn">
                    <i class="fas fa-check"></i> Continue
                </button>
            </div>
        `;
        document.body.appendChild(successModal);

    } catch (error) {
        console.error('Error in completeMPESAPayment:', error);
        showNotification('An error occurred while completing the payment. Please try again.', 'error');
    }
}

function finalizeMPESAPayment(bookingDataStr = null) {
    try {
        let bookingData = null;
        if (bookingDataStr) {
            try {
                bookingData = typeof bookingDataStr === 'string' ? JSON.parse(bookingDataStr) : bookingDataStr;
            } catch (e) {
                console.error('Error parsing booking data:', e);
                showNotification('Error processing booking data', 'error');
                return;
            }
        }

        // Clear cart and update UI
        cart = [];
        updateCartCount();
        renderCart();
        
        // Close all modals
        const cartModal = document.getElementById('cart-modal');
        if (cartModal) {
            cartModal.style.display = 'none';
            cartModal.style.opacity = '0';
            cartModal.style.visibility = 'hidden';
        }
        
        // Remove any payment modals
        const paymentModals = document.querySelectorAll('.payment-options-modal');
        paymentModals.forEach(modal => modal.remove());
        
        // Reset customer form
        const customerForm = document.getElementById('customer-form');
        if (customerForm) {
            customerForm.reset();
        }
        
        // Show success notification
        showNotification('Payment processed successfully!', 'success');
        
        // Force immediate redirection
        window.location.replace('index.html');
    } catch (error) {
        console.error('Error in finalizeMPESAPayment:', error);
        showNotification('An error occurred while finalizing the payment. Please try again.', 'error');
    }
}

async function processMPESAPayment(bookingDataStr = null) {
    try {
        let bookingData = null;
        if (bookingDataStr) {
            try {
                bookingData = typeof bookingDataStr === 'string' ? JSON.parse(bookingDataStr) : bookingDataStr;
            } catch (e) {
                console.error('Error parsing booking data:', e);
                showNotification('Error processing booking data', 'error');
                return;
            }
        }

        // Get phone number
        const phoneInput = document.getElementById('mpesa-phone');
        if (!phoneInput) {
            console.error('Phone input not found');
            showNotification('Error: Phone input not found', 'error');
            return;
        }

        const phoneNumber = phoneInput.value.trim();
        
        // Validate phone number format (e.g., 0703161176)
        if (!/^0\d{9}$/.test(phoneNumber)) {
            showNotification('Please enter a valid phone number (e.g., 0703161176)', 'error');
            return;
        }

        // Remove the phone input modal
        const phoneModal = document.querySelector('.payment-options-modal');
        if (phoneModal) phoneModal.remove();

        // Calculate total amount
        const totalAmount = bookingData ? bookingData.totalPrice : calculateTotal();

        // Create payment prompt modal
        const paymentPrompt = document.createElement('div');
        paymentPrompt.className = 'payment-options-modal';
        paymentPrompt.innerHTML = `
            <div class="payment-options-content">
                <h3>Complete M-PESA Payment</h3>
                <div style="text-align: left; margin: 20px 0; line-height: 1.6;">
                    <p>Please follow these steps to complete your payment:</p>
                    <ol style="text-align: left; margin: 15px 0;">
                        <li>Enter your M-PESA PIN when prompted</li>
                        <li>Confirm the transaction on your phone</li>
                        <li>Wait for the confirmation message</li>
                    </ol>
                    <p><strong>Amount to Pay:</strong> KSH ${totalAmount.toFixed(2)}</p>
                    ${bookingData ? `
                        <p><strong>Booking Details:</strong></p>
                        <ul style="text-align: left; margin: 15px 0;">
                            <li>Room: ${bookingData.name}</li>
                            <li>Check-in: ${bookingData.checkIn}</li>
                            <li>Check-out: ${bookingData.checkOut}</li>
                            <li>Guests: ${bookingData.guests}</li>
                        </ul>
                    ` : ''}
                </div>
                <button onclick="completeMPESAPayment(${bookingData ? JSON.stringify(bookingData).replace(/"/g, '&quot;') : ''})" class="payment-method-btn">
                    <i class="fas fa-check"></i> Confirm Payment
                </button>
                <button onclick="this.parentElement.parentElement.remove()" class="close-btn">Cancel</button>
            </div>
        `;
        document.body.appendChild(paymentPrompt);

    } catch (error) {
        console.error('Error in processMPESAPayment:', error);
        showNotification('An error occurred while processing the payment. Please try again.', 'error');
    }
}