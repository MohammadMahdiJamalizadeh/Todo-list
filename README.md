# 🧩 To-Do List Web App (Express + Vanilla JS)

A simple **To-Do List** web application built with **Express.js (backend)** and **HTML/CSS/JS (frontend)**.  
It demonstrates basic **REST API**, **middleware usage**, and **static file serving** in Express.

---

## ✨ Features
- ➕ Add new tasks  
- ✅ Mark tasks as completed  
- ❌ Delete tasks  
- ✏️ Edit tasks (frontend only)  
- 💾 In-memory backend storage (simulates persistence)  
- 🔄 RESTful API endpoints: `GET`, `POST`, `PUT`, `DELETE`  
- 📂 Served via Express static middleware (`public/`)  
- 🚫 Custom 404 handling  

---

## 🗂 Project Structure
todo-app/
├── public/
│ ├── index.html
│ ├── style.css
│ └── script.js
├── app.js
├── package.json
└── .gitignore

yaml
Copy code

---

## ⚙️ API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/todos` | Get all todos |
| `POST` | `/api/todos` | Add a new todo |
| `PUT` | `/api/todos/:id` | Toggle completed state |
| `DELETE` | `/api/todos/:id` | Remove a todo |

---

## 🚀 Getting Started

### 1️⃣ Install dependencies
```bash
npm install
2️⃣ Start the server
bash
Copy code
node app.js
Server will run on:
👉 http://localhost:3000

