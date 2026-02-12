import React, { useState, useEffect } from 'react'
import Login from './Login'
import RVList from './RVList'

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  }, [token])

  if (!token) return <Login onLogin={setToken} />
  return <RVList token={token} onLogout={() => setToken(null)} />
}
