// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Select the contact form
    const form = document.getElementById('contact-form');

    // Add submit event listener
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default page reload on submit

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // For demo: log the values in console
        console.log(`Name: ${name}, Email: ${email}, Message: ${message}`);

        // Show an alert (simulate sending message)
        alert('Thank you for contacting me! Your message has been received.');

        // Clear the form
        form.reset();
    });
});

/*
Explanation:
- This script handles the contact form submission.
- Prevents default reload when submitting.
- Gets user input values and logs them (for now, no backend).
- Shows a confirmation alert.
- Clears form inputs for next submission.
*/
