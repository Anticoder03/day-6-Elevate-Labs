
# Contact Form with Validation 🎯

A simple, stylish contact form built using **HTML**, **Tailwind CSS**, and **JavaScript**.  
It validates user inputs (Name, Email, and Message) before allowing submission.  
No actual backend is connected – just a front-end demo with validation and a success message.

---

## 🚀 Features
- **Form Fields**: Name, Email, Message, and Submit button.  
- **Validation Rules**:
  - All fields are required.
  - Email must be in a valid format (checked via regex).
- **Error Handling**:
  - Inline error messages displayed below inputs.
  - Prevents form submission if validation fails.
- **Success State**:
  - Displays a success message if the form is valid.
  - Clears inputs after successful submission.
- **Styling**:
  - Built with **Tailwind CSS** for a modern, clean look.
  - Responsive and mobile-friendly.

---

## 🛠️ Tech Stack
- **HTML5** for structure  
- **Tailwind CSS** (via CDN) for styling  
- **JavaScript (Vanilla)** for validation logic  

---

## 📂 Project Structure
```

contact-form/
│── index.html # Main form with embedded CSS
│── script.js # Validation logic (email regex, error handling, success msg)
│── README.md # Project documentation
````

---

## 📱 Live Demo

[Live Preview of the Form](https://wonderful-blancmange-9c65a4.netlify.app/)



---

## ⚙️ Setup & Usage
1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/contact-form.git
````

2. Open `index.html` in your browser.
3. Try submitting the form with:

   * Empty fields ❌
   * Invalid email ❌
   * Proper details ✅ (will show success message)

---

## 🧪 Testing Edge Cases

* Leave all inputs empty → shows errors.
* Enter an invalid email (`test@wrong`) → shows email error.
* Enter special characters in name/message → allowed.
* Valid details → success message appears.

---

## 🎨 Customization

* Update Tailwind classes to tweak colors, spacing, or fonts.
* Modify the `validateEmail()` regex if you need stricter email validation.
* Connect with a backend (PHP, Node.js, etc.) to enable real submissions.

---

## 📜 License

This project is open-source and free to use. ✌️

---

💡 **Tip**: If you want real-time validation (errors shown while typing), you can enhance the JS by listening to `input` events.


