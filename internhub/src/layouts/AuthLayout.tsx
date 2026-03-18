import React from 'react'
import { Outlet } from 'react-router-dom'

const AuthLayout: React.FC = () => {
  return (
    <div>
      <section>
        <Outlet />
      </section>
    </div>
  )
}

export default AuthLayout
