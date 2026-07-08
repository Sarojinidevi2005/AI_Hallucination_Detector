import apiClient from './apiClient'

export async function registerUser(name, email, password) {
  const { data } = await apiClient.post('/register', { name, email, password })
  return data
}

export async function loginUser(email, password) {
  const { data } = await apiClient.post('/login', { email, password })
  return data
}

export async function logoutUser() {
  try {
    await apiClient.post('/logout')
  } catch (err) {
    // ignore - logout is client-side regardless
  }
}
