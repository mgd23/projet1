import axios from 'axios'

const base = (import.meta.env.DEV) ? 'http://localhost:3000/api' : '/api'

export default axios.create({ baseURL: base })
