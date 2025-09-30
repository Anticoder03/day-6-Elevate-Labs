    const form = document.getElementById("contactForm");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const successMessage = document.getElementById("successMessage");

    function validateEmail(email) {
      // Regex for email validation
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(email);
    }

    form.addEventListener("submit", function(event) {
      event.preventDefault();
      
      let valid = true;

      // Reset error messages
      nameError.classList.add("hidden");
      emailError.classList.add("hidden");
      messageError.classList.add("hidden");
      successMessage.classList.add("hidden");

      // Name validation
      if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required.";
        nameError.classList.remove("hidden");
        valid = false;
      }

      // Email validation
      if (emailInput.value.trim() === "") {
        emailError.textContent = "Email is required.";
        emailError.classList.remove("hidden");
        valid = false;
      } else if (!validateEmail(emailInput.value.trim())) {
        emailError.textContent = "Enter a valid email address.";
        emailError.classList.remove("hidden");
        valid = false;
      }

      // Message validation
      if (messageInput.value.trim() === "") {
        messageError.textContent = "Message is required.";
        messageError.classList.remove("hidden");
        valid = false;
      }

      if (valid) {
        successMessage.classList.remove("hidden");
        form.reset();
      }
    });