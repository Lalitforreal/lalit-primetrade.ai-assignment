# 🚀 Scalable REST API with Authentication & Role-Based Access

## 📌 Overview

This project is a scalable backend system built with Node.js and Express, implementing secure authentication, role-based access control, and modular architecture.

It also includes a simple EJS-based frontend to interact with the APIs, demonstrating full-stack integration.

---

## ✨ Features

### 🔐 Authentication & Authorization
- User registration & login
- Password hashing using bcrypt
- JWT-based authentication
- Role-based access control (Admin / User)

---

### 🛒 Product Management (CRUD)
- Create product (Admin only)
- Get all products (Public)
- Update product (Authorized users)
- Delete product (Authorized users)

---

### 🧠 Advanced Features
- Input validation & sanitization
- Centralized error handling
- Protected routes using middleware
- Ownership-based access control
- Search & filtering support (optional)

---

### 🌐 Frontend (EJS + Vanilla JS)
- Register & Login UI
- Token-based authentication (localStorage)
- Protected dashboard
- Add / Delete products
- Real-time success & error messages

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (Mongoose)  
- **Authentication:** JWT, bcrypt  
- **Frontend:** EJS, Vanilla JavaScript  
- **API Testing:** Postman  

---

## 📂 Project Structure
config/
controllers/
middleware/
models/
modules/
public/
views/
routes/
app.js
package.json

---

## 🔗 API Endpoints

### 🔐 Auth Routes

| Method | Endpoint | Description |
|--------|---------|------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |

---

### 🛒 Product Routes

| Method | Endpoint | Access |
|--------|---------|--------|
| GET | `/api/products` | Public |
| POST | `/api/products` | Admin |
| PUT | `/api/products/:id` | Authenticated |
| DELETE | `/api/products/:id` | Authenticated |

---

## 📈 Scalability Notes

This system is designed with scalability and extensibility in mind:

- **Stateless Authentication (JWT):**  
  The backend uses JWT-based authentication, making the system stateless and suitable for horizontal scaling across multiple servers.

- **Modular Architecture:**  
  The codebase is organized into modules (auth, product), allowing easy separation into microservices if needed.

- **Database Scalability:**  
  MongoDB supports horizontal scaling via sharding, making it suitable for handling large datasets.

- **Caching (Future Enhancement):**  
  Frequently accessed data such as product listings can be cached using Redis to reduce database load and improve response time.

- **Load Balancing:**  
  The application can be deployed behind a load balancer (e.g., NGINX) to distribute traffic across multiple instances.

- **Extensibility:**  
  New modules (orders, payments, analytics) can be added without affecting existing functionality due to the modular design.

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
'''

### 2.Install dependencies
npm install

### 3. Setup env
PORT=3000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

### 4. Run the server
npm run dev

### 5. Open in browser
http://localhost:3000/login


⸻

🧪 API Testing (Postman)

A Postman collection is included for easy testing.

Steps:

1. Import the collection
2. Run Login request to generate token
3. Token is auto-stored using environment variables
4. Use other endpoints directly

⸻

🔒 Security Practices

* Passwords hashed using bcrypt
* JWT authentication for protected routes
* Role-based authorization middleware
* Input validation for all endpoints



🚀 Future Improvements

* Redis caching layer
* Rate limiting (API protection)
* Docker containerization
* Swagger API documentation
* Advanced pagination & filtering

⸻

👨‍💻 Author

Built as part of a primetrade.ai Backend Developer Internship assignment.