# Decentralized Book Exchange Network

A MERN stack application that connects readers in your community to lend, swap, or give away physical books, promoting book sharing and reducing waste.

## Features

- 📚 **Book Listings**: Add and manage your book collection
- 🔍 **Advanced Search**: Search by title, author, genre, or location
- 📍 **Location-Based**: Connect with nearby readers for easy exchanges
- 🎭 **Multiple Exchange Types**: Lend, swap, or give away books
- ⭐ **Rating System**: Build trust with user ratings and reviews
- 🔄 **Exchange Tracking**: Track your book exchanges from request to completion
- 🎨 **Modern UI**: Responsive design with Tailwind CSS

## Tech Stack

### Backend
- Node.js & Express
- MongoDB with Mongoose
- JWT Authentication
- Bcrypt for password hashing

### Frontend
- React with Vite
- React Router for navigation
- Axios for API calls
- Tailwind CSS for styling
- React Icons

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB cluster (or local MongoDB)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<db_username>:<db_password>@cluster1.m4kcstf.mongodb.net/?appName=Cluster1
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Project Structure

```
Book-Exchange/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Book.js
│   │   └── Exchange.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── books.js
│   │   └── exchanges.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── Header.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── BookList.jsx
    │   │   ├── BookDetail.jsx
    │   │   ├── AddBook.jsx
    │   │   ├── Profile.jsx
    │   │   ├── MyBooks.jsx
    │   │   └── Exchanges.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    └── vite.config.js
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Books
- `GET /api/books` - Get all books (with filters)
- `GET /api/books/:id` - Get single book
- `POST /api/books` - Create book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

### Exchanges
- `POST /api/exchanges` - Create exchange request
- `GET /api/exchanges/my-exchanges` - Get user exchanges
- `PUT /api/exchanges/:id/status` - Update exchange status
- `PUT /api/exchanges/:id/rate` - Rate exchange

## Usage

1. Register a new account or login
2. Add your location in the profile settings
3. Add books from your collection
4. Browse available books from other users
5. Request to exchange books
6. Approve or decline exchange requests
7. Complete exchanges and rate other users

## Features Explained

### Location-Based Filtering
Books can be filtered by city, and distance-based filtering is available if coordinates are provided.

### Exchange Types
- **Lend**: Temporarily lend your book to someone
- **Swap**: Exchange your book for someone else's
- **Give**: Give away your book for free

### Rating System
Users receive ratings based on completed exchanges, helping build trust in the community.

## Development

### Backend Development
```bash
cd backend
npm run dev  # Runs with nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm run dev  # Runs Vite dev server
```

## License

This project is open source and available under the MIT License.
