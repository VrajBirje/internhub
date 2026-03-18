import { Suspense, useEffect, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { useAppDispatch, useAppSelector } from './store'
import { hydrateAuthFromStorage } from './store/authSlice'
import './App.scss'

function App() {
  const dispatch = useAppDispatch()
  const { status: authStatus } = useAppSelector((state) => state.auth)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    // Hydrate auth from localStorage
    dispatch(hydrateAuthFromStorage())
    setIsHydrated(true)
  }, [dispatch])

  // Don't render routes until hydration is complete
  if (!isHydrated) {
    return <div>Loading...</div>
  }

  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <AppRoutes />
      </Suspense>
    </BrowserRouter>
  )
}

export default App
