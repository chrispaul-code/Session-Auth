# 🔐 Session-Based Authentication using Node.js & MongoDB

This project demonstrates **session-based authentication** using **Node.js, Express, MongoDB, and bcrypt**.  
User sessions are stored persistently in MongoDB using `connect-mongodb-session`.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- express-session
- connect-mongodb-session
- bcryptjs
- EJS (View Engine)

---

## 📂 Project Structure

project/
│── app.js
│── models/
│ └── User.js
│── views/
│ ├── landing.ejs
│ ├── login.ejs
│ ├── register.ejs
│ └── dashboard.ejs
│── README.md
│── package.json


---

## ✨ Features

- User registration with password hashing
- User login using sessions
- Sessions stored in MongoDB
- Protected routes using authentication middleware
- Secure logout by destroying sessions
- Server-side authentication (no JWT)

---

## 🔐 Authentication Flow

Register → Hash Password → Store in Database
Login → Verify Password → Create Session
Session Stored in MongoDB
Protected Route → Session Check
Logout → Session Destroyed


---

## 🧠 Why Session-Based Authentication?

- Sessions are stored on the **server**
- More secure than storing tokens in `localStorage`
- Best suited for traditional web applications
- Session persists even after server restart

---

## ⚙️ Installation & Setup

### Clone the Repository
```bash
git clone <repository-url>
cd project
