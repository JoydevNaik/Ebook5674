# EBook Website - Full Stack Application

A complete full stack ebook website built with React, Node.js, Express, and MongoDB for BCA final year project.

## Features

- 🔐 User Authentication (Register/Login)
- 📚 Book Catalog with Categories
- 📖 Book Reader/Viewer
- 💾 Personal Library (Save favorite books)
- 🔍 Search Functionality
- 👨‍💼 Admin Panel (Add/Edit/Delete books)
- 📱 Responsive Design

## Tech Stack

### Frontend
- React
- React Router
- Axios
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Installation

1. Install all dependencies:
```bash
npm run install-all
```

2. Create a `.env` file in the `server` folder:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ebookdb
JWT_SECRET=your_secret_key_here
```

3. Start MongoDB (make sure MongoDB is running on your system)

4. (Optional) Seed the database with sample books:
```bash
cd server
npm run seed
```

5. Run the application:
```bash
npm run dev
```

The application will run on:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Default Admin Credentials

- Email: admin@ebook.com
- Password: admin123

(Change these after first login for security)

## Project Structure

```
ebook-website/
├── client/          # React frontend
├── server/          # Node.js backend
├── package.json     # Root package.json
└── README.md        # This file
```

## API Endpoints

### Authentication
- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user
- GET /api/auth/me - Get current user

### Books
- GET /api/books - Get all books
- GET /api/books/:id - Get book by ID
- GET /api/books/search/:query - Search books
- POST /api/books - Create book (Admin only)
- PUT /api/books/:id - Update book (Admin only)
- DELETE /api/books/:id - Delete book (Admin only)

### Library
- GET /api/library - Get user's library
- POST /api/library/:bookId - Add book to library
- DELETE /api/library/:bookId - Remove book from library

## License

This project is created for educational purposes.

