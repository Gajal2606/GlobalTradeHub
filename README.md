# 🌍 Global Trade Hub

**Global Trade Hub** is a full-stack web application designed to connect buyers and sellers through a digital B2B marketplace. It enables businesses to showcase products, discover suppliers, manage product listings and communicate through inquiries.

## 🚀 Features

- 🔐 User Registration and Login
- 👥 Buyer and Seller Roles
- 🛍️ Product Marketplace
- 🔎 Product Search and Category Filtering
- ➕ Add and Manage Products
- 📦 My Products Management
- 🏢 Business Profile Management
- 📩 Send and Manage Inquiries
- 🔔 Notifications
- 📊 User Dashboard

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend UI |
| Vite | Frontend development and build tool |
| CSS | Styling |
| Node.js | Backend runtime |
| Express.js | Backend API |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |

## 📂 Project Structure

```text
GlobalTradeHub/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
└── backend/
    ├── src/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   └── server.js
    └── package.json
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Gajal2606/GlobalTradeHub.git
```

### 2. Setup Backend

```bash
cd GlobalTradeHub/GlobalTradeHub/backend
npm install
```

Create a `.env` file in the backend directory and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node src/server.js
```

### 3. Setup Frontend

Open a separate terminal:

```bash
cd GlobalTradeHub/GlobalTradeHub/frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🎯 Project Objective

The objective of Global Trade Hub is to provide a digital platform where businesses can showcase their products, discover trading opportunities and connect with potential buyers and suppliers through an organized marketplace.

## 🔮 Future Scope

- Online payment integration
- Advanced product recommendations
- Shipment and order tracking
- Product and seller verification
- Advanced analytics
- Deployment and scalability improvements

## 👩‍💻 Developed By

**Gajal**

College Project – Global Trade Hub
