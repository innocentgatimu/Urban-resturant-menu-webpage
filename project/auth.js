// User state
let currentUser = null;

// Check authentication on page load
document.addEventListener('DOMContentLoaded', () => {
    // If not on login page, continue as guest
    if (!window.location.pathname.includes('login.html')) {
        continueAsGuest();
    }
});

// Function to continue as guest
function continueAsGuest() {
    // Create a temporary guest session
    const guestUser = {
        id: 'guest_' + Date.now(),
        name: 'Guest User',
        isGuest: true
    };
    
    // Save guest session
    localStorage.setItem('currentUser', JSON.stringify(guestUser));
    currentUser = guestUser;
    
    // Update UI
    updateUserUI();
}

// Handle Google Sign-In response
function handleCredentialResponse(response) {
    try {
        // Decode the JWT token
        const responsePayload = jwt_decode(response.credential);
        
        // Update user state
        currentUser = {
            name: responsePayload.name,
            email: responsePayload.email,
            picture: responsePayload.picture,
            isGuest: false
        };
        
        // Save user to localStorage
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Update UI
        updateUserUI();
        
        // Show success notification
        showNotification('Successfully signed in!');
        
        // Redirect to home page if on login page
        if (window.location.pathname.includes('login.html')) {
            window.location.href = 'index.html';
        }
    } catch (error) {
        console.error('Error handling Google Sign-In:', error);
        showError('Failed to process Google Sign-In. You can continue as guest.');
    }
}

// Update UI based on user state
function updateUserUI() {
    const navRight = document.querySelector('.nav-right');
    if (!navRight) return;
    
    if (currentUser) {
        // Remove Google Sign-In button
        const signInButton = document.querySelector('.g_id_signin');
        if (signInButton) signInButton.remove();
        
        // Add user profile
        const userProfile = document.createElement('div');
        userProfile.className = `user-profile ${currentUser.isGuest ? 'guest' : ''}`;
        
        // Only add image for non-guest users
        if (!currentUser.isGuest) {
            const img = document.createElement('img');
            img.src = currentUser.picture || 'https://via.placeholder.com/32';
            img.alt = currentUser.name;
            img.onerror = function() {
                this.src = 'https://via.placeholder.com/32';
            };
            userProfile.appendChild(img);
        }
        
        // Add user name
        const span = document.createElement('span');
        span.textContent = currentUser.name;
        userProfile.appendChild(span);
        
        // Add user menu only for non-guest users
        if (!currentUser.isGuest) {
            const userMenu = document.createElement('div');
            userMenu.className = 'user-menu';
            userMenu.innerHTML = `
                <div class="user-menu-item" onclick="viewProfile()">
                    <i class="fas fa-user"></i>
                    <span>Profile</span>
                </div>
                <div class="user-menu-item" onclick="viewOrders()">
                    <i class="fas fa-shopping-bag"></i>
                    <span>My Orders</span>
                </div>
                <div class="user-menu-item" onclick="signOut()">
                    <i class="fas fa-sign-out-alt"></i>
                    <span>Sign Out</span>
                </div>
            `;
            
            // Add click handlers
            userProfile.addEventListener('click', () => {
                userMenu.classList.toggle('active');
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!userProfile.contains(e.target) && !userMenu.contains(e.target)) {
                    userMenu.classList.remove('active');
                }
            });
            
            navRight.appendChild(userMenu);
        }
        
        navRight.appendChild(userProfile);
    } else {
        // Remove user profile and menu if they exist
        const userProfile = document.querySelector('.user-profile');
        const userMenu = document.querySelector('.user-menu');
        if (userProfile) userProfile.remove();
        if (userMenu) userMenu.remove();
    }
}

// Sign out function
function signOut() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserUI();
    showNotification('Successfully signed out!');
    window.location.href = 'login.html';
}

// View profile function
function viewProfile() {
    if (currentUser && !currentUser.isGuest) {
        // Implement profile view logic
        showNotification('Profile view coming soon!');
    }
}

// View orders function
function viewOrders() {
    if (currentUser && !currentUser.isGuest) {
        // Implement orders view logic
        showNotification('Orders view coming soon!');
    }
}

// Check if user is signed in
function isSignedIn() {
    return currentUser !== null;
}

// Get current user
function getCurrentUser() {
    return currentUser;
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('error-message');
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    }
    console.error(message);
} 