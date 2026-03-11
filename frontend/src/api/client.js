import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export async function createSession(data) {
  const response = await api.post('/api/sessions', {
    data: JSON.stringify(data),
  });
  return response.data;
}

export async function updateSession(id, data) {
  const response = await api.put(`/api/sessions/${id}`, {
    data: JSON.stringify(data),
  });
  return response.data;
}

export async function getSession(id) {
  const response = await api.get(`/api/sessions/${id}`);
  return response.data;
}

export async function getAllSessions() {
  const response = await api.get('/api/sessions');
  return response.data;
}

export async function deleteSession(id) {
  const response = await api.delete(`/api/sessions/${id}`);
  return response.data;
}

export async function generatePDF(id, sessionData) {
  const response = await api.post(
    `/api/generate/pdf/${id || 'inline'}`,
    sessionData || null,
    { responseType: 'blob' },
  );
  return response.data;
}
