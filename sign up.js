document.getElementById("signinForm").addEventListener("submit", function (event) {
            event.preventDefault();

            const firstName = document.getElementById("FirstName").value;
            const lastName = document.getElementById("LastName").value;
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;
            const confirmpassword = document.getElementById("confirmpassword").value;

            document.getElementById("FirstNameError").innerText = "";
            document.getElementById("LastNameError").innerText = "";
            document.getElementById("emailError").innerText = "";
            document.getElementById("passwordError").innerText = "";
            document.getElementById("confirmpasswordError").innerText = "";

            const emailpattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
            let isValid = true;

            if (firstName === "") {
                document.getElementById("FirstNameError").innerText = "First name is required";
                isValid = false;
            }

            if (lastName === "") {
                document.getElementById("LastNameError").innerText = "Last name is required";
                isValid = false;
            }

            if (email === "") {
                document.getElementById("emailError").innerText = "Email is required";
                isValid = false;
            } else if (!email.match(emailpattern)) {
                document.getElementById("emailError").innerText = "Invalid email format";
                isValid = false;
            }

            if (password.length < 8) {
                document.getElementById("passwordError").innerText = "Password must be at least 8 characters";
                isValid = false;
            }

            if (password !== confirmpassword) {
                document.getElementById("confirmpasswordError").innerText = "Passwords do not match";
                isValid = false;
            }

            if (isValid) {
                alert("Form submitted successfully!");
                this.submit(); // This will now work correctly if all validations pass
            }
        });