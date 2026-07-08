# Blood Management System

A full-stack web application designed to simplify blood donation and management processes by connecting donors, recipients, and blood management services through an easy-to-use platform. The system helps users understand blood donation eligibility, find compatible blood groups, manage donation requests, and maintain organized blood-related information.

---

## 📌 Project Overview

The **Blood Management System** is a web-based platform developed to improve the efficiency of blood donation management.

The application provides a user-friendly interface where donors can learn about donation requirements, recipients can understand blood compatibility, and organizations can manage blood-related information effectively.

---

## ✨ Features

### 🩸 Donor Information
- Provides blood donation eligibility guidelines.
- Explains donation requirements and restrictions.
- Helps users understand the donation process.

### 🏥 Recipient Support
- Displays blood group compatibility information.
- Shows which blood groups can donate to and receive from others.
- Helps recipients understand their blood requirements.

### 💻 Interactive User Interface
- Responsive design for desktop, tablet, and mobile devices.
- Modern and clean user experience.
- Interactive sections and popup information displays.

### 📚 Blood Education
- Information about:
  - Blood groups
  - Donation frequency
  - Eligibility criteria
  - Donation process

### 🔐 Backend Integration
- Dynamic data management through backend APIs.
- Organized handling of blood-related information.

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js

### Tools & Libraries
- npm
- Git & GitHub
- REST APIs

---

## 📂 Project Structure

```

blood-management/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── server.js
│   └── package.json
│
└── README.md

````

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ritikalama0815/blood-management.git
````

Navigate into the project:

```bash
cd blood-management
```

---

## Frontend Setup

Go to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
npm start
```

The frontend will run on:

```
http://localhost:3000
```

---

## Backend Setup

Open another terminal:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm run dev
```

The backend will run on:

```
http://localhost:5000
```

---

## 🩸 Blood Compatibility Chart

| Blood Type | Can Donate To    | Can Receive From |
| ---------- | ---------------- | ---------------- |
| O-         | All blood types  | O-               |
| O+         | O+, A+, B+, AB+  | O-, O+           |
| A-         | A-, A+, AB-, AB+ | O-, A-           |
| A+         | A+, AB+          | O-, O+, A-, A+   |
| B-         | B-, B+, AB-, AB+ | O-, B-           |
| B+         | B+, AB+          | O-, O+, B-, B+   |
| AB-        | AB-, AB+         | O-, A-, B-, AB-  |
| AB+        | AB+              | All blood types  |

---

## 🎯 Future Improvements

* User authentication system
* Real-time blood availability tracking
* Donor and recipient dashboards
* Hospital integration
* Email/SMS notifications
* Location-based donor search

---


[1]: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes?source=post_page-----808c1dff7a9c----------------------&utm_source=chatgpt.com "About the repository README file - GitHub Docs"
