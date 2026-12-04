# 🩸 Smart Blood Donation Platform

A full-stack web application designed to connect blood donors and hospitals, making it easier to manage blood donation requests and improve access to blood donors during emergencies.

🌐 **Live Demo:** [Smart Blood Donation](https://smart-blood-donation-1hug.vercel.app/)

## ✨ Features

### 👤 Donor Module

- Donor registration and login
- Secure authentication
- Donor dashboard
- Manage donor information

### 🏥 Hospital Module

- Hospital registration and login
- Secure hospital authentication
- Hospital dashboard
- Manage blood requests

### 🩸 Blood Request Management

- Create and manage blood requests
- Match donors based on blood group
- Consider donor location and request urgency
- Track blood request information

### 📧 Notifications

- Automated email notifications using Brevo
- Helps communicate urgent blood requirements to donors

### 🔐 Security

- JWT-based authentication
- Password hashing using bcrypt
- Protected routes
- Cookie-based authentication

## 🛠️ Tech Stack

| Category        | Technologies                    |
| --------------- | ------------------------------- |
| Frontend        | React, TypeScript, Tailwind CSS |
| Backend         | Node.js, Express.js             |
| Database        | MongoDB, Mongoose               |
| Authentication  | JWT, bcrypt                     |
| HTTP Client     | Axios                           |
| Notifications   | Brevo                           |
| Deployment      | Vercel, Render                  |
| Version Control | Git, GitHub                     |

## 🏗️ Project Structure

```text
Smart_Blood_Donation/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── index.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB database
- Git

### 1. Clone the repository

```bash
git clone https://github.com/satish723/Smart_Blood_Donation.git
cd Smart_Blood_Donation
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory and configure the environment variables required by the backend:

```env
PORT=5000
DB_URL=your_mongodb_connection_string
DB_NAME=your_database_name
JWT_SECRET=your_jwt_secret
ORIGIN=http://localhost:5173
```

Add any other environment variables required by your backend configuration, such as email service credentials.

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal to access the application.

> For local development, ensure the frontend API requests point to your local backend. For the deployed application, the frontend communicates with the hosted backend.

## 🚀 Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

**Live Application:** https://smart-blood-donation-1hug.vercel.app/

## 🎯 Project Objective

The main objective of this project is to simplify the blood donation process by connecting donors and hospitals through a centralized platform. It aims to reduce the time spent searching for suitable donors and improve communication during emergency blood requirements.

## 👨‍💻 Developer

**Satish Kandregula**

- GitHub: [satish723](https://github.com/satish723)
- LinkedIn: [kandregula-satish](https://www.linkedin.com/in/kandregula-satish/)

---

⭐ If you find this project useful, consider giving it a star!
