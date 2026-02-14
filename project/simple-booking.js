// Simple Booking Modal Implementation
document.addEventListener('DOMContentLoaded', function() {
    console.log('Simple booking script loaded');
    
    // Create a simple booking modal
    const simpleModal = document.createElement('div');
    simpleModal.id = 'simple-booking-modal';
    simpleModal.style.cssText = `
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        z-index: 99999;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
        overflow-y: auto;
    `;
    
    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        position: relative;
        background-color: white;
        margin: 5% auto;
        padding: 2rem;
        width: 90%;
        max-width: 500px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    `;
    
    // Add close button
    const closeButton = document.createElement('span');
    closeButton.innerHTML = '&times;';
    closeButton.style.cssText = `
        position: absolute;
        right: 1rem;
        top: 1rem;
        font-size: 1.5rem;
        cursor: pointer;
        color: #666;
    `;
    closeButton.onclick = function() {
        simpleModal.style.display = 'none';
        simpleModal.style.opacity = '0';
        simpleModal.style.visibility = 'hidden';
    };
    
    // Add scroll to top button for booking modal
    const scrollToTopButton = document.createElement('button');
    scrollToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopButton.style.cssText = `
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
        z-index: 100000;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
    `;
    scrollToTopButton.onclick = function() {
        simpleModal.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    
    // Show scroll button when scrolling down
    simpleModal.addEventListener('scroll', function() {
        if (simpleModal.scrollTop > 300) {
            scrollToTopButton.style.display = 'block';
        } else {
            scrollToTopButton.style.display = 'none';
        }
    });
    
    // Add title
    const title = document.createElement('h2');
    title.textContent = 'Book Your Stay';
    title.style.marginBottom = '1.5rem';
    
    // Create form
    const form = document.createElement('form');
    form.id = 'simple-booking-form';
    
    // Add form fields
    const formFields = [
        { id: 'simple-check-in', label: 'Check-in Date:', type: 'date' },
        { id: 'simple-check-out', label: 'Check-out Date:', type: 'date' },
        { id: 'simple-guests', label: 'Number of Guests:', type: 'number', min: '1', max: '4' },
        { id: 'simple-name', label: 'Full Name:', type: 'text' },
        { id: 'simple-phone', label: 'Phone Number:', type: 'tel' }
    ];
    
    formFields.forEach(field => {
        const formGroup = document.createElement('div');
        formGroup.style.marginBottom = '1.5rem';
        
        const label = document.createElement('label');
        label.htmlFor = field.id;
        label.textContent = field.label;
        label.style.display = 'block';
        label.style.marginBottom = '0.5rem';
        label.style.color = '#333';
        label.style.fontWeight = '500';
        
        const input = document.createElement('input');
        input.type = field.type;
        input.id = field.id;
        input.required = true;
        if (field.min) input.min = field.min;
        if (field.max) input.max = field.max;
        input.style.cssText = `
            width: 100%;
            padding: 0.8rem;
            border: 1px solid #ddd;
            border-radius: 5px;
            font-size: 1rem;
        `;
        
        formGroup.appendChild(label);
        formGroup.appendChild(input);
        form.appendChild(formGroup);
    });
    
    // Add booking summary
    const summary = document.createElement('div');
    summary.id = 'simple-booking-summary';
    summary.style.cssText = `
        margin: 1.5rem 0;
        padding: 1rem;
        background-color: #f8f9fa;
        border-radius: 5px;
    `;
    form.appendChild(summary);
    
    // Add submit button
    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.textContent = 'Continue to Payment';
    submitButton.style.cssText = `
        width: 100%;
        padding: 1rem;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 5px;
        font-size: 1rem;
        cursor: pointer;
    `;
    form.appendChild(submitButton);
    
    // Create payment modal
    const paymentModal = document.createElement('div');
    paymentModal.id = 'simple-payment-modal';
    paymentModal.style.cssText = `
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        z-index: 100000;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
        overflow-y: auto;
    `;
    
    // Add scroll to top button for payment modal
    const paymentScrollToTopButton = document.createElement('button');
    paymentScrollToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    paymentScrollToTopButton.style.cssText = `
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
    paymentScrollToTopButton.onclick = function() {
        paymentModal.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    
    // Show scroll button when scrolling down
    paymentModal.addEventListener('scroll', function() {
        if (paymentModal.scrollTop > 300) {
            paymentScrollToTopButton.style.display = 'block';
        } else {
            paymentScrollToTopButton.style.display = 'none';
        }
    });
    
    // Create payment modal content
    const paymentContent = document.createElement('div');
    paymentContent.style.cssText = `
        position: relative;
        background-color: white;
        margin: 5% auto;
        padding: 2rem;
        width: 90%;
        max-width: 500px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    `;
    
    // Add close button for payment modal
    const paymentCloseButton = document.createElement('span');
    paymentCloseButton.innerHTML = '&times;';
    paymentCloseButton.style.cssText = `
        position: absolute;
        right: 1rem;
        top: 1rem;
        font-size: 1.5rem;
        cursor: pointer;
        color: #666;
    `;
    paymentCloseButton.onclick = function() {
        paymentModal.style.display = 'none';
        paymentModal.style.opacity = '0';
        paymentModal.style.visibility = 'hidden';
    };
    
    // Add payment title
    const paymentTitle = document.createElement('h2');
    paymentTitle.textContent = 'Complete Your Booking';
    paymentTitle.style.marginBottom = '1.5rem';
    
    // Add booking details
    const bookingDetails = document.createElement('div');
    bookingDetails.id = 'simple-booking-details';
    bookingDetails.style.cssText = `
        margin: 1.5rem 0;
        padding: 1rem;
        background-color: #f8f9fa;
        border-radius: 5px;
    `;
    
    // Add payment methods
    const paymentMethods = document.createElement('div');
    paymentMethods.style.cssText = `
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin: 1.5rem 0;
    `;
    
    // Add M-PESA button
    const mpesaButton = document.createElement('button');
    mpesaButton.innerHTML = '<i class="fas fa-mobile-alt"></i> Pay with M-PESA';
    mpesaButton.style.cssText = `
        padding: 1rem;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 5px;
        font-size: 1rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
    `;
    mpesaButton.onclick = function() {
        showMpesaPayment();
    };
    
    // Add Cash button
    const cashButton = document.createElement('button');
    cashButton.innerHTML = '<i class="fas fa-money-bill-wave"></i> Pay with Cash';
    cashButton.style.cssText = `
        padding: 1rem;
        background-color: #2196F3;
        color: white;
        border: none;
        border-radius: 5px;
        font-size: 1rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
    `;
    cashButton.onclick = function() {
        showCashPayment();
    };
    
    // Add buttons to payment methods
    paymentMethods.appendChild(mpesaButton);
    paymentMethods.appendChild(cashButton);
    
    // Assemble payment modal
    paymentContent.appendChild(paymentCloseButton);
    paymentContent.appendChild(paymentTitle);
    paymentContent.appendChild(bookingDetails);
    paymentContent.appendChild(paymentMethods);
    paymentModal.appendChild(paymentContent);
    document.body.appendChild(paymentModal);
    document.body.appendChild(paymentScrollToTopButton);
    
    // Create M-PESA payment modal
    const mpesaModal = document.createElement('div');
    mpesaModal.id = 'simple-mpesa-modal';
    mpesaModal.style.cssText = `
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        z-index: 100001;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
        overflow-y: auto;
    `;
    
    // Add scroll to top button for M-PESA modal
    const mpesaScrollToTopButton = document.createElement('button');
    mpesaScrollToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    mpesaScrollToTopButton.style.cssText = `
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
        z-index: 100002;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
    `;
    mpesaScrollToTopButton.onclick = function() {
        mpesaModal.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    
    // Show scroll button when scrolling down
    mpesaModal.addEventListener('scroll', function() {
        if (mpesaModal.scrollTop > 300) {
            mpesaScrollToTopButton.style.display = 'block';
        } else {
            mpesaScrollToTopButton.style.display = 'none';
        }
    });
    
    // Create M-PESA modal content
    const mpesaContent = document.createElement('div');
    mpesaContent.style.cssText = `
        position: relative;
        background-color: white;
        margin: 5% auto;
        padding: 2rem;
        width: 90%;
        max-width: 500px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    `;
    
    // Add close button for M-PESA modal
    const mpesaCloseButton = document.createElement('span');
    mpesaCloseButton.innerHTML = '&times;';
    mpesaCloseButton.style.cssText = `
        position: absolute;
        right: 1rem;
        top: 1rem;
        font-size: 1.5rem;
        cursor: pointer;
        color: #666;
    `;
    mpesaCloseButton.onclick = function() {
        mpesaModal.style.display = 'none';
        mpesaModal.style.opacity = '0';
        mpesaModal.style.visibility = 'hidden';
    };
    
    // Add M-PESA title
    const mpesaTitle = document.createElement('h2');
    mpesaTitle.textContent = 'M-PESA Payment';
    mpesaTitle.style.marginBottom = '1.5rem';
    
    // Add M-PESA instructions
    const mpesaInstructions = document.createElement('p');
    mpesaInstructions.textContent = 'Please enter your M-PESA registered phone number to proceed with payment.';
    mpesaInstructions.style.marginBottom = '1.5rem';
    
    // Add phone input
    const phoneInput = document.createElement('input');
    phoneInput.type = 'tel';
    phoneInput.id = 'simple-mpesa-phone';
    phoneInput.placeholder = 'e.g., 0703161176';
    phoneInput.style.cssText = `
        width: 100%;
        padding: 0.8rem;
        border: 1px solid #ddd;
        border-radius: 5px;
        font-size: 1rem;
        margin-bottom: 1rem;
    `;
    
    // Add phone format hint
    const phoneHint = document.createElement('small');
    phoneHint.textContent = 'Format: 0703161176';
    phoneHint.style.cssText = `
        display: block;
        margin-top: 0.5rem;
        color: #666;
    `;
    
    // Add continue button
    const continueButton = document.createElement('button');
    continueButton.textContent = 'Continue to Payment';
    continueButton.style.cssText = `
        width: 100%;
        padding: 1rem;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 5px;
        font-size: 1rem;
        cursor: pointer;
        margin-top: 1rem;
    `;
    continueButton.onclick = function() {
        processMpesaPayment();
    };
    
    // Assemble M-PESA modal
    mpesaContent.appendChild(mpesaCloseButton);
    mpesaContent.appendChild(mpesaTitle);
    mpesaContent.appendChild(mpesaInstructions);
    mpesaContent.appendChild(phoneInput);
    mpesaContent.appendChild(phoneHint);
    mpesaContent.appendChild(continueButton);
    mpesaModal.appendChild(mpesaContent);
    document.body.appendChild(mpesaModal);
    document.body.appendChild(mpesaScrollToTopButton);
    
    // Create Cash payment modal
    const cashModal = document.createElement('div');
    cashModal.id = 'simple-cash-modal';
    cashModal.style.cssText = `
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        z-index: 100001;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
        overflow-y: auto;
    `;
    
    // Add scroll to top button for Cash modal
    const cashScrollToTopButton = document.createElement('button');
    cashScrollToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    cashScrollToTopButton.style.cssText = `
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
        z-index: 100002;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
    `;
    cashScrollToTopButton.onclick = function() {
        cashModal.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    
    // Show scroll button when scrolling down
    cashModal.addEventListener('scroll', function() {
        if (cashModal.scrollTop > 300) {
            cashScrollToTopButton.style.display = 'block';
        } else {
            cashScrollToTopButton.style.display = 'none';
        }
    });
    
    // Create Cash modal content
    const cashContent = document.createElement('div');
    cashContent.style.cssText = `
        position: relative;
        background-color: white;
        margin: 5% auto;
        padding: 2rem;
        width: 90%;
        max-width: 500px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    `;
    
    // Add close button for Cash modal
    const cashCloseButton = document.createElement('span');
    cashCloseButton.innerHTML = '&times;';
    cashCloseButton.style.cssText = `
        position: absolute;
        right: 1rem;
        top: 1rem;
        font-size: 1.5rem;
        cursor: pointer;
        color: #666;
    `;
    cashCloseButton.onclick = function() {
        cashModal.style.display = 'none';
        cashModal.style.opacity = '0';
        cashModal.style.visibility = 'hidden';
    };
    
    // Add Cash title
    const cashTitle = document.createElement('h2');
    cashTitle.textContent = 'Cash Payment Instructions';
    cashTitle.style.marginBottom = '1.5rem';
    
    // Add Cash instructions
    const cashInstructions = document.createElement('div');
    cashInstructions.id = 'simple-cash-instructions';
    cashInstructions.style.cssText = `
        margin: 1.5rem 0;
        padding: 1rem;
        background-color: #f8f9fa;
        border-radius: 5px;
        line-height: 1.6;
    `;
    
    // Add confirm button
    const confirmButton = document.createElement('button');
    confirmButton.textContent = 'I Understand';
    confirmButton.style.cssText = `
        width: 100%;
        padding: 1rem;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 5px;
        font-size: 1rem;
        cursor: pointer;
        margin-top: 1rem;
    `;
    confirmButton.onclick = function() {
        completeCashPayment();
    };
    
    // Assemble Cash modal
    cashContent.appendChild(cashCloseButton);
    cashContent.appendChild(cashTitle);
    cashContent.appendChild(cashInstructions);
    cashContent.appendChild(confirmButton);
    cashModal.appendChild(cashContent);
    document.body.appendChild(cashModal);
    document.body.appendChild(cashScrollToTopButton);
    
    // Create confirmation modal
    const confirmationModal = document.createElement('div');
    confirmationModal.id = 'simple-confirmation-modal';
    confirmationModal.style.cssText = `
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        z-index: 100002;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
        overflow-y: auto;
    `;
    
    // Add scroll to top button for confirmation modal
    const confirmationScrollToTopButton = document.createElement('button');
    confirmationScrollToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    confirmationScrollToTopButton.style.cssText = `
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
        z-index: 100003;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
    `;
    confirmationScrollToTopButton.onclick = function() {
        confirmationModal.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    
    // Show scroll button when scrolling down
    confirmationModal.addEventListener('scroll', function() {
        if (confirmationModal.scrollTop > 300) {
            confirmationScrollToTopButton.style.display = 'block';
        } else {
            confirmationScrollToTopButton.style.display = 'none';
        }
    });
    
    // Create confirmation modal content
    const confirmationContent = document.createElement('div');
    confirmationContent.style.cssText = `
        position: relative;
        background-color: white;
        margin: 5% auto;
        padding: 2rem;
        width: 90%;
        max-width: 500px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    `;
    
    // Add confirmation title
    const confirmationTitle = document.createElement('h2');
    confirmationTitle.textContent = 'Booking Confirmation';
    confirmationTitle.style.marginBottom = '1.5rem';
    
    // Add confirmation message
    const confirmationMessage = document.createElement('div');
    confirmationMessage.id = 'simple-confirmation-message';
    confirmationMessage.style.cssText = `
        margin: 1.5rem 0;
        padding: 1rem;
        background-color: #f8f9fa;
        border-radius: 5px;
        line-height: 1.6;
        white-space: pre-line;
    `;
    
    // Add close button
    const closeConfirmationButton = document.createElement('button');
    closeConfirmationButton.textContent = 'Close';
    closeConfirmationButton.style.cssText = `
        width: 100%;
        padding: 1rem;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 5px;
        font-size: 1rem;
        cursor: pointer;
        margin-top: 1rem;
    `;
    closeConfirmationButton.onclick = function() {
        confirmationModal.style.display = 'none';
        confirmationModal.style.opacity = '0';
        confirmationModal.style.visibility = 'hidden';
        // Reset the page
        window.location.reload();
    };
    
    // Assemble confirmation modal
    confirmationContent.appendChild(confirmationTitle);
    confirmationContent.appendChild(confirmationMessage);
    confirmationContent.appendChild(closeConfirmationButton);
    confirmationModal.appendChild(confirmationContent);
    document.body.appendChild(confirmationModal);
    document.body.appendChild(confirmationScrollToTopButton);
    
    // Add form submit handler
    form.onsubmit = function(e) {
        e.preventDefault();
        
        const checkIn = document.getElementById('simple-check-in').value;
        const checkOut = document.getElementById('simple-check-out').value;
        const guests = document.getElementById('simple-guests').value;
        const name = document.getElementById('simple-name').value;
        const phone = document.getElementById('simple-phone').value;
        
        if (!checkIn || !checkOut || !guests || !name || !phone) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Calculate nights and total price
        const start = new Date(checkIn);
        const end = new Date(checkOut);
        const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        
        if (nights <= 0) {
            alert('Check-out date must be after check-in date');
            return;
        }
        
        // Get room price from global booking variable
        const price = window.booking ? window.booking.price : 1000;
        const totalPrice = nights * price;
        
        // Update booking data
        window.booking.checkIn = checkIn;
        window.booking.checkOut = checkOut;
        window.booking.guests = parseInt(guests);
        window.booking.nights = nights;
        window.booking.totalPrice = totalPrice;
        window.booking.customerName = name;
        window.booking.customerPhone = phone;
        
        // Generate a random room number based on room type
        let roomNumber;
        switch(window.booking.id) {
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
        window.booking.roomNumber = roomNumber;
        
        // Update booking details in payment modal
        const bookingDetailsElement = document.getElementById('simple-booking-details');
        bookingDetailsElement.innerHTML = `
            <p><strong>Room Type:</strong> ${window.booking.name}</p>
            <p><strong>Room Number:</strong> ${roomNumber}</p>
            <p><strong>Check-in:</strong> ${checkIn}</p>
            <p><strong>Check-out:</strong> ${checkOut}</p>
            <p><strong>Guests:</strong> ${guests}</p>
            <p><strong>Total Price:</strong> KSH ${totalPrice.toFixed(2)}</p>
        `;
        
        // Hide booking modal and show payment modal
        simpleModal.style.display = 'none';
        simpleModal.style.opacity = '0';
        simpleModal.style.visibility = 'hidden';
        
        paymentModal.style.display = 'block';
        setTimeout(() => {
            paymentModal.style.opacity = '1';
            paymentModal.style.visibility = 'visible';
        }, 10);
    };
    
    // Function to show M-PESA payment
    function showMpesaPayment() {
        paymentModal.style.display = 'none';
        paymentModal.style.opacity = '0';
        paymentModal.style.visibility = 'hidden';
        
        mpesaModal.style.display = 'block';
        setTimeout(() => {
            mpesaModal.style.opacity = '1';
            mpesaModal.style.visibility = 'visible';
        }, 10);
    }
    
    // Function to process M-PESA payment
    function processMpesaPayment() {
        const phoneNumber = document.getElementById('simple-mpesa-phone').value.trim();
        
        // Validate phone number format (e.g., 0703161176)
        if (!/^0\d{9}$/.test(phoneNumber)) {
            alert('Please enter a valid phone number (e.g., 0703161176)');
            return;
        }
        
        // Hide M-PESA modal
        mpesaModal.style.display = 'none';
        mpesaModal.style.opacity = '0';
        mpesaModal.style.visibility = 'hidden';
        
        // Show confirmation
        showConfirmation('M-PESA');
    }
    
    // Function to show cash payment
    function showCashPayment() {
        paymentModal.style.display = 'none';
        paymentModal.style.opacity = '0';
        paymentModal.style.visibility = 'hidden';
        
        // Update cash instructions
        const cashInstructionsElement = document.getElementById('simple-cash-instructions');
        cashInstructionsElement.innerHTML = `
            <p>Dear ${window.booking.customerName},</p>
            <p>Your booking will be handled at the front desk.</p>
            <p>Please follow these steps:</p>
            <ol>
                <li>Proceed to the front desk</li>
                <li>Inform the staff about your booking</li>
                <li>Hand over the cash payment</li>
                <li>You will receive a receipt and room key</li>
            </ol>
            <p><strong>Booking Details:</strong></p>
            <ul>
                <li>Room Type: ${window.booking.name}</li>
                <li>Room Number: ${window.booking.roomNumber}</li>
                <li>Check-in: ${window.booking.checkIn}</li>
                <li>Check-out: ${window.booking.checkOut}</li>
                <li>Guests: ${window.booking.guests}</li>
                <li>Total Amount to Pay: KSH ${window.booking.totalPrice.toFixed(2)}</li>
            </ul>
        `;
        
        cashModal.style.display = 'block';
        setTimeout(() => {
            cashModal.style.opacity = '1';
            cashModal.style.visibility = 'visible';
        }, 10);
    }
    
    // Function to complete cash payment
    function completeCashPayment() {
        cashModal.style.display = 'none';
        cashModal.style.opacity = '0';
        cashModal.style.visibility = 'hidden';
        
        // Show confirmation
        showConfirmation('Cash');
    }
    
    // Function to show confirmation
    function showConfirmation(paymentMethod) {
        const confirmationMessageElement = document.getElementById('simple-confirmation-message');
        confirmationMessageElement.innerHTML = `
            <p>Booking Confirmed!</p>
            <p><strong>Room Details:</strong></p>
            <ul>
                <li>Room Type: ${window.booking.name}</li>
                <li>Room Number: ${window.booking.roomNumber}</li>
                <li>Check-in: ${window.booking.checkIn}</li>
                <li>Check-out: ${window.booking.checkOut}</li>
                <li>Guests: ${window.booking.guests}</li>
                <li>Total Price: KSH ${window.booking.totalPrice.toFixed(2)}</li>
            </ul>
            <p><strong>Payment Method:</strong> ${paymentMethod}</p>
            <p>A staff member will escort you to your room upon arrival.</p>
        `;
        
        confirmationModal.style.display = 'block';
        setTimeout(() => {
            confirmationModal.style.opacity = '1';
            confirmationModal.style.visibility = 'visible';
        }, 10);
    }
    
    // Assemble modal
    modalContent.appendChild(closeButton);
    modalContent.appendChild(title);
    modalContent.appendChild(form);
    simpleModal.appendChild(modalContent);
    document.body.appendChild(simpleModal);
    document.body.appendChild(scrollToTopButton);
    
    // Override the original addToAccommodationCart function
    window.addToAccommodationCart = function(roomId) {
        console.log('Simple booking: Room ID', roomId);
        
        const room = accommodations.find(item => item.id === roomId);
        if (!room) {
            console.error('Room not found:', roomId);
            alert('Error: Room not found');
            return;
        }
        
        // Store booking data in global variable
        window.booking = {
            id: room.id,
            name: room.name,
            price: room.price,
            type: 'accommodation'
        };
        
        // Show the simple modal
        simpleModal.style.display = 'block';
        setTimeout(() => {
            simpleModal.style.opacity = '1';
            simpleModal.style.visibility = 'visible';
        }, 10);
        
        // Set min date for check-in
        const checkInInput = document.getElementById('simple-check-in');
        if (checkInInput) {
            checkInInput.min = new Date().toISOString().split('T')[0];
        }
    };
    
    console.log('Simple booking modal created');
}); 