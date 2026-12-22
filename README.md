# SCORP – Full Stack E-Commerce Website

SCORP is a full-stack e-commerce web application built for an online clothing store. It provides customers with a shopping experience where they can explore products, manage their carts, place orders and make payments.

The project also includes an Admin Dashboard to manage products and orders.

## 🚀 Live Demo

- **Frontend:** Add your deployed frontend URL here
- **Admin Dashboard:** Add your deployed admin URL here
- **Backend API:** Add your deployed backend URL here

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Cloudinary

### Payment Integration
- Stripe Payment Gateway

### Deployment & Tools
- Git & GitHub
- Vercel
- MongoDB Atlas
- Cloudinary
- VS Code
- Postman

## ✨ Features

### Customer Website
- Responsive home page
- Product collections
- Product category filtering
- Product details page
- Shopping cart management
- Add and remove cart items
- User registration and login
- JWT-based user authentication
- Place orders
- View order history
- Stripe payment integration
- About Us and Contact Us pages

### Admin Dashboard
- Admin authentication
- Admin dashboard
- Add new products
- Upload product images
- View all products
- Remove products
- View customer orders
- Update order status
- Manage product inventory through the dashboard

### Backend
- REST API development
- User authentication
- Admin authentication
- Product management APIs
- Cart management APIs
- Order management APIs
- Stripe payment integration
- MongoDB database connectivity
- Cloudinary image storage

## 📂 Project Structure

```text
SCORP--E-COMMERCE_WEBSITE-
│
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── ...
│
└── admin/
    └── scorp/
        ├── src/
        ├── public/
        ├── package.json
        └── ...
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Kiri-04/SCORP--E-COMMERCE_WEBSITE-.git
```

```bash
cd SCORP--E-COMMERCE_WEBSITE-
```

### 2. Setup Frontend

```bash
cd Frontend
npm install
npm run dev
```

### 3. Setup Backend

```bash
cd Backend
npm install
node routes/server.js
```

### 4. Setup Admin Dashboard

```bash
cd admin/scorp
npm install
npm run dev
```

## 🔐 Environment Variables

Create the required `.env` files for the frontend and backend.

Configure the necessary environment variables for:

- MongoDB connection
- JWT authentication
- Cloudinary credentials
- Stripe API keys
- Backend API URL

Use the variable names expected by the application source code.

**Important:** Never upload actual API keys, database credentials, JWT secrets or payment gateway secrets to GitHub.

## 💳 Payment Integration

SCORP integrates the Stripe payment gateway to support online payments during checkout.

## ☁️ Deployment

The project is deployed using Vercel.

The application is divided into three separately deployed parts:

- Customer-facing frontend
- Backend API
- Admin dashboard

MongoDB Atlas is used for database hosting, while Cloudinary handles product image storage.

## 📚 Project Development

The project was developed by building the customer-facing React application, creating the backend APIs, implementing authentication, developing the admin dashboard and integrating the frontend with the backend.

The development also involved implementing product management, cart functionality, order processing and Stripe payment integration.

## 👨‍💻 Developer

**Kiran Yadav**

GitHub: [Kiri-04](https://github.com/Kiri-04)

Project: SCORP – E-Commerce Website

---

⭐ If you find this project interesting, feel free to explore the repository!
