# 💳 Interactive Card Form App

A responsive React app that allows users to input and preview credit card details in real-time. Built with modern form validation, live card preview, and a clean user experience using Tailwind CSS.

## 🚀 Features

- 🎨 Live preview of a credit card (front and back) as users type
- ✅ Form validation using `react-hook-form`
- 🔒 Custom validations for card number, expiry date, and CVC
- 📱 Responsive design optimized for both mobile and desktop
- 🔁 Redirect to a success screen after valid form submission
- ✨ Tailwind CSS for styling and layout
- 🌐 React Router for navigation between pages

## 📂 Project Structure

```
src/
├── assets/                  # Images used for background and card visuals
├── pages/
│   └── Home.jsx            # Main form and card preview component
│   └── Success.jsx         # Success page after form submission
├── App.jsx                 # Route configuration
└── main.jsx                # React app entry point
|___global.css
```

## 🛠️ Tech Stack

- **React 18+**
- **React Router**
- **React Hook Form**
- **Tailwind CSS**

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ruthexy/INTERACTIVE-CARD.git
   cd interactive-card-form-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Visit `http://localhost:5173` (or the Vite default port)

## 🔍 Validation Rules

- **Cardholder Name:** Required
- **Card Number:** Must be exactly 16 digits
- **Expiry Month:** Must be between 01 and 12
- **Expiry Year:** Required
- **CVC:** Must be exactly 3 digits

## 🧪 How It Works

1. Users fill out the credit card form.
2. Input is instantly reflected in a stylized card preview.
3. Upon clicking **"Confirm"**, validations are performed.
4. If valid, users are redirected to the success screen with a confirmation.
5. Clicking **"Continue"** returns to the form.



## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

## ✍️ Author

Developed by **[Ruth Okwuokenye]**