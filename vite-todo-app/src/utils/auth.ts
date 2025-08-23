const API_BASE_URL = import.meta.env.VITE_API_URL;

export interface User {
  id: string;
  email: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  email?: string; // email optional for backward compatibility
}

// Token management
export const getToken = (): string | null => {
  return localStorage.getItem('authToken');
};

export const setToken = (token: string): void => {
  localStorage.setItem('authToken', token);
};

export const removeToken = (): void => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userEmail');
};

// email management
export const getUserEmail = (): string | null => {
  return localStorage.getItem('userEmail');
};

export const setUserEmail = (email: string): void => {
  localStorage.setItem('userEmail', email);
};

export const isAuthenticated = (): boolean => {
  const token = getToken();
  return token !== null && token.length > 0;
};

// API calls
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw new Error('Invalid email or password. Please try again.');
  }

  const data = await response.json();
  
  // store email if provided, otherwise use the email from credentials
  if (data.email) {
    setUserEmail(data.email);
  } else {
    setUserEmail(credentials.email);
  }

  return data;
};

export const signup = async (credentials: SignupCredentials): Promise<AuthResponse> => {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Signup failed (${response.status})`);
  }

  const data = await response.json();
  
  // store email if provided, otherwise use the email from credentials
  if (data.email) {
    setUserEmail(data.email);
  } else {
    setUserEmail(credentials.email);
  }

  return data;
};

export const logout = (): void => {
  removeToken();
  window.location.href = '/login';
};

// API helper with auth header
export const apiRequest = async (url: string, options: RequestInit = {}): Promise<Response> => {
  const token = getToken();
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  return fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  });
};
