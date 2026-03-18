import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAppSelector } from '../store'

type Props = {
  children: React.ReactElement
  requiredRole?: 'student' | 'company' | 'superadmin'
}

const ProtectedRoute: React.FC<Props> = ({ children, requiredRole }) => {
  const { token, user, status } = useAppSelector((state: any) => state.auth)

  // Show loading while auth is being restored from storage
  if (status === 'loading') {
    return <div>Loading...</div>
  }

  // If no token, redirect to login
  if (!token) {
    return <Navigate to="/auth/login" replace />
  }

  // If user data is missing, redirect to login
  if (!user) {
    return <Navigate to="/auth/login" replace />
  }

  // If role is specified, check if user has the required role
  if (requiredRole && user.userType !== requiredRole) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute
