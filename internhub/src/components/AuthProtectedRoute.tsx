import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAppSelector } from '../store'

type Props = {
  children: React.ReactElement
}

const AuthProtectedRoute: React.FC<Props> = ({ children }) => {
  const { token } = useAppSelector(
    (state: any) => state.auth
  );

  // If user is already logged in/registered, redirect to home
  if (token) {
    return <Navigate to="/" replace />
  }

  return children
}

export default AuthProtectedRoute
