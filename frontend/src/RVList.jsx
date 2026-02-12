import React, { useState, useEffect } from 'react'
import api from './api'

export default function RVList({ token, onLogout }){
  const [list, setList] = useState([])
  const [form, setForm] = useState({ patientName:'', doctorName:'', date:'', time:'', observation:'' })
  const [editing, setEditing] = useState(null)

  const headers = { Authorization: `Bearer ${token}` }

  const load = async () => {
    const res = await api.get('/rvs', { headers })
    setList(res.data)
  }

  useEffect(()=>{ load() }, [])

  const submit = async e => {
    e.preventDefault()
    if (editing) {
      await api.put(`/rvs/${editing}`, form, { headers })
      setEditing(null)
    } else {
      await api.post('/rvs', form, { headers })
    }
    setForm({ patientName:'', doctorName:'', date:'', time:'', observation:'' })
    load()
  }

  const edit = (rv) => {
    setEditing(rv._id)
    setForm({ patientName: rv.patientName, doctorName: rv.doctorName, date: rv.date?.slice(0,10), time: rv.time, observation: rv.observation })
  }

  const remove = async (id) => {
    if (!confirm('Supprimer ce rendez-vous ?')) return
    await api.delete(`/rvs/${id}`, { headers })
    load()
  }

  return (
    <div className="container">
      <header>
        <h2>Rendez‑vous</h2>
        <button onClick={onLogout}>Se déconnecter</button>
      </header>

      <form onSubmit={submit} className="rv-form">
        <input placeholder="Patient" value={form.patientName} onChange={e=>setForm({...form, patientName: e.target.value})} required />
        <input placeholder="Médecin" value={form.doctorName} onChange={e=>setForm({...form, doctorName: e.target.value})} required />
        <input type="date" value={form.date} onChange={e=>setForm({...form, date: e.target.value})} required />
        <input placeholder="Heure (HH:MM)" value={form.time} onChange={e=>setForm({...form, time: e.target.value})} required />
        <input placeholder="Observation" value={form.observation} onChange={e=>setForm({...form, observation: e.target.value})} />
        <button type="submit">{editing ? 'Modifier' : 'Ajouter'}</button>
        {editing && <button type="button" onClick={()=>{ setEditing(null); setForm({ patientName:'', doctorName:'', date:'', time:'', observation:'' })}}>Annuler</button>}
      </form>

      <ul className="rv-list">
        {list.map(rv => (
          <li key={rv._id}>
            <div><b>{rv.patientName}</b> — {rv.doctorName}</div>
            <div>{new Date(rv.date).toLocaleDateString()} {rv.time}</div>
            <div>{rv.observation}</div>
            <div className="actions">
              <button onClick={()=>edit(rv)}>Modifier</button>
              <button onClick={()=>remove(rv._id)}>Supprimer</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
