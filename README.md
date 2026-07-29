# 🏥 CareConnect

CareConnect is a full-stack MERN healthcare web application that helps users access emergency healthcare services quickly. It includes an AI Health Assistant, Emergency SOS, Nearby Hospitals, Hospital Map, and Emergency Contacts.

## 🚀 Features

- 🔐 User Authentication (JWT)
- 🤖 AI Health Assistant (Google Gemini)
- 🚨 Emergency SOS
- 🏥 Nearby Hospitals
- 📍 Hospital Location Map
- 👨‍👩‍👧 Emergency Contacts
- 📱 Responsive Design

## 🛠 Tech Stack

### Frontend (Client)
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend (Server)
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Google Gemini API

## 📂 Project Structure

```text
CareConnect/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── models/
│   ├── middleware/
│   ├── config/
│   ├── package.json
│   └── index.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/your-username/CareConnect.git
```

### Install Client

```bash
cd client
npm install
npm run dev
```

### Install Server

```bash
cd server
npm install
npm run dev
```

## 🔑 Environment Variables

Create a `.env` file inside the **server** folder.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

## 📸 Screenshots

_Add screenshots of the application after deployment._

## 👨‍💻 Author

**Methuku Raghu Mohan**

---

⭐ If you find this project useful, consider starring the repository.