# 🔐 MERN Stack Authentication System

A secure, full-stack user authentication and authorization service built using **MongoDB**, **Express.js**, **React**, and **Node.js**. Implements stateless token-based authentication using **JSON Web Tokens (JWT)** and **bcrypt** password hashing.

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)](https://jwt.io/)

---

## ✨ Features

- 👤 **User Registration & Login**: Validated inputs with encrypted password storage.
- 🔒 **Password Hashing**: Uses `bcryptjs` with salted rounds to secure credentials.
- 🔑 **JWT Token Generation**: Generates and verifies signed JSON Web Tokens for protected routes.
- 🌐 **CORS Configured**: Secure cross-origin resource sharing between backend and frontend.
- 📱 **Clean React UI**: Responsive interface for registration, login, and dashboard view.

---

## 🏗️ Project Architecture

```
authentication/
├── backend/
│   ├── server.js          # Express entry point & API route handlers
│   ├── package.json
│   └── .env.example       # Example environment variables
└── frontend/
    ├── src/               # React components and views
    ├── Api.js             # Centralized API service for HTTP requests
    └── package.json
```

---

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas URI

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:
```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/usecaseDB
JWT_SECRET=your_super_secret_jwt_key
```

Start the backend server:
```bash
npm run dev
# Server running on http://localhost:5001
```

### 3. Frontend Setup
In a separate terminal:
```bash
cd frontend
npm install
npm start
# Client running on http://localhost:3000
```

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/register` | Register a new user | ❌ |
| `POST` | `/api/login` | Authenticate user & return JWT token | ❌ |
| `GET` | `/api/profile` | Retrieve authenticated user profile | ✅ (Bearer Token) |

---

## 📄 License
This project is open-source and available under the ISC License.
