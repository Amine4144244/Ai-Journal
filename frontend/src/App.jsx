import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import NewEntry from './pages/CreateEntry';
import EditEntry from './pages/EditEntry';
import ProtectedRoute from './components/PrivateRoute';
import { useDispatch } from 'react-redux';
import { checkAuth } from './store/slices/authSlice';
import Layout from './components/Layout';

const MainLayout = ({ children }) => (
  <div className="bg-gray-50 min-h-screen">
    <Navbar />
    <Layout>
      <main className="container mx-auto p-4">{children}</main>
    </Layout>
  </div>
);

const AppContent = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  useEffect(() => {
    // Avoid checkAuth on login/register to prevent redirect loops if token is expired
    if (location.pathname !== '/login' && location.pathname !== '/register') {
      dispatch(checkAuth());
    }
  }, [dispatch, location.pathname]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/*"
        element={
          <MainLayout>
            <Routes>
              <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
              <Route path="/entries/new" element={<ProtectedRoute><NewEntry /></ProtectedRoute>} />
              <Route path="/edit/:id" element={<ProtectedRoute><EditEntry /></ProtectedRoute>} />
            </Routes>
          </MainLayout>
        }
      />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;