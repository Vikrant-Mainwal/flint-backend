#  Flint Backend — URL Shortener Platform

A scalable backend for a URL shortening platform, built with Node.js, Express, and MongoDB.

---

## 🚀 Features

- Generate short URLs
- Fast redirection using unique IDs
- Basic analytics (click count)
- RESTful API
- Input validation & error handling
- Environment-based configuration

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- NanoID
- dotenv


---

## 📁 Project Structure

```
flint-backend/
│
├── controllers/
├── models/
├── routes/
├── middleware/
├── config/
├── utils/
│
├── server.js
├── package.json
└── .env
```

---

## ⚙️ Setup

### Clone repo
```
git clone https://github.com/Vikrant-Mainwal/flint-backend.git
cd flint-backend
```

### Install dependencies
```
npm install
```

### Create .env
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
BASE_URL=http://localhost:5000
```

### Run server
```
npm run dev
```

---

## 📡 API

### Create Short URL
**POST** `/api/url`

Request:
```json
{
  "originalUrl": "https://example.com"
}
```

Response:
```json
{
  "shortUrl": "http://localhost:5000/api/url/abc123"
}
```

---

### Redirect
**GET** `/:shortId`

Redirects to original URL.

---

### Analytics
**GET** `/api/url/:shortId`

Response:
```json
{
  "originalUrl": "...",
  "clicks": 10,
  "createdAt": "..."
}
```

---

## 🧠 Design

- NanoID for unique short IDs
- MVC structure
- Stateless backend
- Env-based configs

---

## 🚧 Future Improvements

- Authentication (JWT)
- Advanced analytics
- Redis caching
- Custom aliases
- Link expiry

---

## 👨‍💻 Author

Vikrant Mainwal  
B.Tech, MNNIT Allahabad

---

## ⭐ Support

Star the repo if you like it!
