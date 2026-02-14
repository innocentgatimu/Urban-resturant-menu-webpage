# Restaurant Website

A simple, interactive restaurant website built with HTML, CSS, and JavaScript.

## Features

- Interactive menu with category filtering
- Real-time cart management
- Waiter selection and order confirmation
- Staff profiles and information
- Responsive design for all devices

## Setup Instructions

1. Add the following images to the `/images` directory:
   - `hero-bg.jpg` - Restaurant ambiance photo
   - `chef.jpg` - Photo of Chef Charles Harz
   - `waiter1.jpg` - Photo of Nelson Kanyau
   - `waiter2.jpg` - Photo of Kelvin Gasui
   - `waiter3.jpg` - Photo of Filex Kanyoni
   - `waiter4.jpg` - Photo of Andy Innocent
   - `burger.jpg` - Classic Burger photo
   - `pizza.jpg` - Margherita Pizza photo
   - `salad.jpg` - Caesar Salad photo
   - `dessert.jpg` - Chocolate Lava Cake photo

2. Open the website:
   - Double-click the `index.html` file to open it in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server
     
     # Using Python 2
     python -m SimpleHTTPServer
     ```
   Then visit `http://localhost:8000` in your browser

## Usage

1. Browse the menu and add items to your cart
2. Click the cart icon to review your order
3. Enter your name and table number
4. Select your preferred waiter
5. Confirm your order
6. Complete the payment process

## Note

This is a demo project. For production use, you would need to:
1. Add proper backend services
2. Implement a real payment gateway
3. Add proper authentication
4. Add proper error handling
5. Use a proper web server 

<section class="accommodation-section">
    <h2>Our Rooms</h2>
    <div class="section-divider">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
    </div>
    <div class="accommodation-categories">
        <!-- Categories will be populated by JavaScript -->
    </div>
    <div id="accommodation-grid" class="accommodation-grid">
        <!-- Accommodation items will be populated by JavaScript -->
    </div>
</section> 