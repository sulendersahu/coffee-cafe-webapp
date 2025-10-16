# Coffee Cafe — Fullstack Template

This project is a complete fullstack coffee cafe app scaffold.

## Features
- Node.js + Express backend with MongoDB (Mongoose)
- JWT authentication (user + admin)
- REST APIs for products & orders
- React + Vite + Tailwind frontend with polished UI
- Admin panel to add products, change price, and update order status
- Seed script with sample data

## Local setup
1. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Start backend:
   ```bash
   cd backend
   npm install
   npm run seed
   npm run dev
   ```
3. Start frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Open http://localhost:5173

Admin user: admin@coffee.local / adminpass
