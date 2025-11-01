import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000', // Ganti dengan URL backend NestJS kamu
})

export default api
