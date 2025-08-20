// contact form validation 
// form validation 
document.getElementById("enquiry-form").addEventListener("submit", function(event) {
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const emailError = document.getElementById("email-error");
    const phoneError = document.getElementById("phone-error");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\+?\d{10,15}$/;

    let isValid = true;

    // Reset error messages
    emailError.textContent = "";
    phoneError.textContent = "";
    emailError.style.display = "none";
    phoneError.style.display = "none";

    // Email validation
    if (!emailPattern.test(emailInput.value)) {
        emailError.textContent = "Please enter a valid email address.";
        emailError.style.display = "block";
        isValid = false;
    }

    // Phone validation
    if (!phonePattern.test(phoneInput.value)) {
        phoneError.textContent = "Please enter a valid phone number.";
        phoneError.style.display = "block";
        isValid = false;
    }

    // Prevent form submission if there are errors
    if (!isValid) {
        event.preventDefault();
    }
});



// ajax code for otp 

    // Send OTP via AJAX
    $('#sendOtpBtn').on('click', function(event) {
        event.preventDefault(); // Prevent form submission

        // Capture form fields
        var name = $('#name').val();
        var email = $('#email').val();
        var phone = $('#phone').val();
        var project = $('#project-list-select').val();
        var budget = $('#budget-select').val();
        var city = $('input[placeholder="City"]').val();
        var source = $('#source-select').val();
        var message = $('#message').val();

        // Log form field values to the console
        console.log("Name:", name);
        console.log("Email:", email);
        console.log("Phone:", phone);
        console.log("Project:", project);
        console.log("Budget:", budget);
        console.log("City:", city);
        console.log("Source:", source);
        console.log("Message:", message);

        // Send AJAX request to send OTP
        $.ajax({
          //url: "https://script.google.com/macros/s/AKfycbwXcYSC2bvrBam6lSbrBbrjRoDK4beH3IYUehPng3sqg_AvSPhi9miRx1RlNcY0ZorpNw/exec",
          url:"send_otp_ajax.php",
          type: "POST",
          data: {
            name: name,
            email: email,
            phone: phone,
            project: project,
            budget: budget,
            city: city,
            source: source,
            message: message,
          },
          success: function (response) {
            window.location='otp.php';
          },
        });
    });

    // Verify OTP via AJAX
    $('#verifyOtpBtn').on('click', function() {
        var otp = $('#otp').val();

        // Log OTP value to the console
        console.log("OTP:", otp);

        $.ajax({
            url: 'verify_otp_ajax.php',
            type: 'POST',
            data: {
                otp: otp
            },
            success: function(response) {
                $('#response').html(response); 
            }
        });
    });