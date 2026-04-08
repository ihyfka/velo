# Velo ✍️

Velo is a modern, full-stack blog and article publishing application designed for a seamless reading and writing experience. It runs on a fast, responsive interface and a secure backend.

## 🛠️ Tech Stack

* **Frontend:** React + Vite
* **Backend:** Node + Express
* **Database:** PostgreSQL
* **Hosting:** Active

## 🏚️ Architecture

The project operates as a monorepo with a strict split architecture to allow independent deployment and scaling:

```text
velo/
├── client/          (Frontend)
│   ├── public/
│   ├── src/         
│   └── vite.config.js 
└── server/          (Backend)
    ├── src/ 
    └── server.js    