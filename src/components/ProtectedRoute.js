import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute() {
  const { user, isReady } = useAuth();
  if (!isReady) {
    return <p role="status">Chargement du compte…</p>;
  }
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
