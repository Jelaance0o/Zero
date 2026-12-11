import React, { useEffect } from 'react'
import { router } from './app.routes'
import { RouterProvider } from 'react-router'
import { useAuth } from '../features/auth/hooks/useAuth'
const App = () => {

  const auth = useAuth()
  useEffect(()=>{
    auth.handleGetMe()
  },[])
  return (
      
    <RouterProvider router={router}>
     <h1 className="text-3xl font-bold underline">
        Hello, World!
      </h1>
    </RouterProvider>

  )
}

export default App
