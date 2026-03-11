document.getElementById('jobForm').addEventListener('submit', function(event) {
    // Prevent the page from refreshing
    event.preventDefault();

    // Get input values
    const name = document.getElementById('fullName').value;
    const message = document.getElementById('message');

    // Simple validation/logic
    if (name.trim() === "") {
        message.style.color = "red";
        message.textContent = "Please enter your name.";
    } else {
        message.style.color = "green";
        message.textContent = "Thank you, " + name + "! Your application was sent.";
        
        // Clear the form
        document.getElementById('jobForm').reset();
    }
});