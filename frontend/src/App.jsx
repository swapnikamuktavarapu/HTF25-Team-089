import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BookList from './pages/BookList';
import BookDetail from './pages/BookDetail';
import AddBook from './pages/AddBook';
import Profile from './pages/Profile';
import MyBooks from './pages/MyBooks';
import Exchanges from './pages/Exchanges';
import RouteTest from './pages/RouteTest';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/books" element={<BookList />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/add-book" element={<AddBook />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/my-books" element={<MyBooks />} />
            <Route path="/exchanges" element={<Exchanges />} />
            <Route path="/test-routes" element={<RouteTest />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
