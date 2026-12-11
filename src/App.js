import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import Logout from './pages/Logout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Profile from './pages/Profile';
import ExchangeRequest from './pages/ExchangeRequest';
import Confirmation from './pages/Confirmation';
import Login from './pages/Login';
import Register from './pages/Register';
import MyProfile from './pages/MyProfile';
import IncomingRequests from './pages/IncomingRequests';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/logout" element={<Logout />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/explorer" element={<Explore />} />
            <Route path="/profil" element={<Navigate to="/profil/fatima" replace />} />
            <Route path="/profil/:id" element={<Profile />} />
            <Route path="/demande/:id" element={<ExchangeRequest />} />
            <Route path="/confirmation/:id" element={<Confirmation />} />
            <Route path="/mon-profil" element={<MyProfile />} />
            <Route path="/mes-demandes" element={<IncomingRequests />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
