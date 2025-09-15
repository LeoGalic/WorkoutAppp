// src/utils/api.js
import axios from "axios"

export const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "http://localhost:4000/api",
})

// automatski dodaj token
API.interceptors.request.use(cfg => {
  const token = localStorage.getItem("token")
  if (token) cfg.headers.Authorization = "Bearer " + token
  return cfg
})

// AUTH
export const Auth = {
  async register({ name, email, password }) {
    const { data } = await API.post("/auth/register", { name, email, password })
    localStorage.setItem("token", data.token)
    localStorage.setItem("user", JSON.stringify(data.user))
    return data
  },
  async login({ email, password }) {
    const { data } = await API.post("/auth/login", { email, password })
    localStorage.setItem("token", data.token)
    localStorage.setItem("user", JSON.stringify(data.user))
    return data
  },
  logout() {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
  },
  currentUser() {
    const raw = localStorage.getItem("user")
    return raw ? JSON.parse(raw) : null
  }
}

// EXERCISES
export const Exercises = {
  async list(params = {}) {
    const { data } = await API.get("/exercises", { params })
    return data
  },
  async create(ex) {
    const { data } = await API.post("/exercises", ex)
    return data
  },
  async update(id, ex) {
    await API.delete(`/exercises/${id}`)
    const { data } = await API.post("/exercises", { ...ex, id })
    return data
  },
  async remove(id) {
    await API.delete(`/exercises/${id}`)
  }
}
