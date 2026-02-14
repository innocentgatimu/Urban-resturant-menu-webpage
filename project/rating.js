// Store ratings in localStorage to persist data
let ratings = JSON.parse(localStorage.getItem('restaurantRatings')) || [];

function submitRating(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const rating = {
        id: Date.now(),
        waiterName: formData.get('waiter'),
        foodName: formData.get('foodItem'),
        foodRating: parseInt(formData.get('foodRating')),
        serviceRating: parseInt(formData.get('serviceRating')),
        comment: formData.get('comment'),
        date: new Date().toISOString()
    };

    ratings.push(rating);
    localStorage.setItem('restaurantRatings', JSON.stringify(ratings));
    
    // Reset form and show thank you message
    event.target.reset();
    showThankYouMessage(rating.waiterName, rating.foodName);
}

function showThankYouMessage(waiterName, foodName) {
    const messageDiv = document.getElementById('ratingMessage');
    const form = document.getElementById('ratingForm');
    
    // Hide the form
    form.style.display = 'none';
    
    // Show personalized thank you message with animation
    messageDiv.innerHTML = `
        <div class="thank-you-content">
            <div class="thank-you-icon">
                <i class="fas fa-check-circle" style="font-size: 64px; color: #4CAF50; margin-bottom: 20px;"></i>
            </div>
            <h2 style="color: #4CAF50;">Thank You for Your Feedback!</h2>
            <p style="font-size: 1.1em;">We appreciate you taking the time to rate your experience.</p>
            <div class="rating-summary" style="margin: 15px 0; padding: 15px; background: #f8f8f8; border-radius: 8px;">
                <p><strong>Waiter:</strong> ${waiterName}</p>
                <p><strong>Dish:</strong> ${foodName}</p>
            </div>
            <p style="color: #666;">Your feedback helps us improve our service and maintain our high standards.</p>
            <button onclick="resetRatingForm()" class="rate-again-btn" style="margin-top: 20px;">
                <i class="fas fa-star" style="margin-right: 8px;"></i>Rate Another Experience
            </button>
        </div>
    `;
    
    // Show the message with fade-in effect
    messageDiv.style.display = 'block';
    messageDiv.style.opacity = '0';
    setTimeout(() => {
        messageDiv.style.transition = 'opacity 0.5s ease-in';
        messageDiv.style.opacity = '1';
    }, 10);
}

function resetRatingForm() {
    const messageDiv = document.getElementById('ratingMessage');
    const form = document.getElementById('ratingForm');
    
    // Hide thank you message with fade-out effect
    messageDiv.style.transition = 'opacity 0.5s ease-out';
    messageDiv.style.opacity = '0';
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
        // Show form again
        form.style.display = 'block';
        form.style.opacity = '0';
        setTimeout(() => {
            form.style.transition = 'opacity 0.5s ease-in';
            form.style.opacity = '1';
        }, 10);
    }, 500);
}

// Calculate average ratings
function getAverageRatings() {
    if (ratings.length === 0) return { food: 0, service: 0 };
    
    const totals = ratings.reduce((acc, rating) => {
        return {
            food: acc.food + rating.foodRating,
            service: acc.service + rating.serviceRating
        };
    }, { food: 0, service: 0 });
    
    return {
        food: (totals.food / ratings.length).toFixed(1),
        service: (totals.service / ratings.length).toFixed(1)
    };
} 