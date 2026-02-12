import React, { useState } from 'react'
import api from './api'

export default function Login({ onLogin }){
  const [login, setLogin] = useState('secretaire')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')

  const submit = async e => {
    e.preventDefault()
    try{
      const res = await api.post('/auth/login', { login, password })
      onLogin(res.data.token)
    }catch(e){
      setErr(e?.response?.data?.msg || 'Erreur')
    }
  }

  return (
    <div className="container">
      <h2>Connexion secrétaire</h2>
      <form onSubmit={submit}>
        <div>
          <label>Login</label>
          <input value={login} onChange={e=>setLogin(e.target.value)} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button type="submit">Se connecter</button>
        {err && <p className="error">{err}</p>}
      </form>
      <p>Compte initial: <b>secretaire</b> / <b>Marseille#10</b></p>
    </div>
  )
}
