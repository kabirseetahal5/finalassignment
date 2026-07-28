document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Clear previous errors
    document.querySelectorAll(".error").forEach(e => e.innerText = "");

    //document.getElementById("successMsg").style.display = "none";

    let valid = true;

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const product = document.getElementById("product").value;

    // First Name
    if (firstName === "") {
        document.getElementById("firstNameError").innerText = "First name is required.";
        valid = false;
    }

    // Last Name
    if (lastName === "") {
        document.getElementById("lastNameError").innerText = "Last name is required.";
        valid = false;
    }

    // Email
    if (email === "") {
        document.getElementById("emailError").innerText = "Email address is required.";
        valid = false;
    }
    else if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerText = "Please enter a valid email address.";
        valid = false;
    }

    // Success
    if (valid) {
        document.getElementById("successMsg").style.display = "block";

        document.getElementById("orderForm").reset();
    }
});