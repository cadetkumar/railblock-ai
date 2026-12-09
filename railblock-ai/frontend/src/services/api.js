/**
 * Central API Client for RailBlock AI
 */

const API_BASE_URL = "/api/v1";

export const getToken = () => localStorage.getItem('railblock_token');
export const setToken = (token) => localStorage.setItem('railblock_token', token);
export const removeToken = () => localStorage.removeItem('railblock_token');

async function fetchApi(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  try {
    const response = await fetch(url, { ...options, headers });
    
    let data;
    try {
      data = await response.json();
    } catch (e) {
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }
      return { success: true };
    }

    if (!response.ok) {
      if (data.error && data.error.message) {
        throw new Error(data.error.message);
      }
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return data;
  } catch (error) {
    console.error(`API Fetch Error [${endpoint}]:`, error.message);
    throw error;
  }
}

export const login = async (email, password) => {
  const res = await fetchApi('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  if (res && res.success && res.data.token) {
    setToken(res.data.token);
    localStorage.setItem('railblock_user', JSON.stringify(res.data.user));
  }
  return res;
};

export const logout = () => {
  removeToken();
  localStorage.removeItem('railblock_user');
  window.location.hash = 'login';
};

export const getCsvDashboard = () => fetchApi('/csv-dashboard');
