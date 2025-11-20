import React from 'react'
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/authContext';

const ProtectedRoute = ({children}) => {

  const location = useLocation();
  const {isAuthenticated, loading} = useAuth();

  if (loading) {
    return <div>Loading.....</div>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{from: location}} replace />
  }

  return children;

}

export default ProtectedRoute
