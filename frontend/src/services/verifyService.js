import apiClient from './apiClient'

export async function verifyQuestion(question) {
  const { data } = await apiClient.post('/verify', { question })
  return data
}

export async function getHistory(search = '', limit = 50, skip = 0) {
  const { data } = await apiClient.get('/history', { params: { search, limit, skip } })
  return data
}

export async function deleteHistoryItem(id) {
  const { data } = await apiClient.delete(`/history/${id}`)
  return data
}

export async function exportHistoryJson(id) {
  const response = await apiClient.get(`/history/${id}/export/json`, { responseType: 'blob' })
  return response.data
}

export async function exportHistoryPdf(id) {
  const response = await apiClient.get(`/history/${id}/export/pdf`, { responseType: 'blob' })
  return response.data
}

export async function getAnalytics() {
  const { data } = await apiClient.get('/analytics')
  return data
}

export async function getProfile() {
  const { data } = await apiClient.get('/profile')
  return data
}

export async function updateProfile(payload) {
  const { data } = await apiClient.put('/profile', payload)
  return data
}

export async function changePassword(currentPassword, newPassword) {
  const { data } = await apiClient.put('/profile/password', {
    current_password: currentPassword,
    new_password: newPassword,
  })
  return data
}

export async function deleteAccount() {
  const { data } = await apiClient.delete('/profile')
  return data
}
