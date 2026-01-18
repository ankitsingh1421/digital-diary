const API_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('authToken');

export const API = {
  signup: async (data) => {
    const res = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message || 'Signup failed');
    localStorage.setItem('authToken', result.token);
    authToken = result.token;
    return result;
  },
  login: async (email, password) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message || 'Login failed');
    localStorage.setItem('authToken', result.token);
    authToken = result.token;
    return result;
  },
  getDiaries: async () => {
    const res = await fetch(`${API_URL}/diaries`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    return await res.json();
  },
  saveDiary: async (diary) => {
    const method = diary._id ? 'PUT' : 'POST';
    const url = diary._id ? `${API_URL}/diaries/${diary._id}` : `${API_URL}/diaries`;
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify(diary),
    });
    return await res.json();
  },
  deleteDiary: async (diaryId) => {
    await fetch(`${API_URL}/diaries/${diaryId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
  },
};
