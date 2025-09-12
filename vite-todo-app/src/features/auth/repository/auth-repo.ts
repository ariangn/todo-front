import type { LoginCredentials, SignupCredentials, AuthResponse } from '../entity/user';

const API_BASE_URL = import.meta.env.VITE_API_URL;

// JWT token constants
const JWT_PARTS_COUNT = 3;
const JWT_PAYLOAD_INDEX = 1;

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

// check if token is expired
export const isTokenExpired = (): boolean => {
  const token = getToken();
  if (!token) return true;

  try {
    const parts = token.split('.');
    if (parts.length !== JWT_PARTS_COUNT) return true;

    // decode the payload 
    const payload = JSON.parse(atob(parts[JWT_PAYLOAD_INDEX]));
    if (payload.exp) {
      const currentTime = Math.floor(Date.now() / 1000);
      return payload.exp < currentTime;
    }
    
    return false;
  } catch (error) {
    console.error('Error decoding token:', error);
    return true; // if we can't decode, assume expired
  }
};

// Enhanced authentication check
export const isAuthenticated = (): boolean => {
  const token = getToken();
  if (!token || token.length === 0) return false;
  
  // Check if token is expired
  if (isTokenExpired()) {
    console.log('Token is expired, removing from storage');
    removeToken();
    return false;
  }
  
  return true;
};

// periodic token validation
let tokenValidationInterval: NodeJS.Timeout | null = null;

export const startTokenValidation = (): void => {
  // Clear any existing interval
  if (tokenValidationInterval) {
    clearInterval(tokenValidationInterval);
  }
  
  // Check token every 5 minutes
  tokenValidationInterval = setInterval(() => {
    if (isTokenExpired()) {
      console.log('Periodic check: Token expired, logging out user');
      removeToken();
      window.location.href = '/login';
    }
  }, 5 * 60 * 1000); // 5 minutes
};

export const stopTokenValidation = (): void => {
  if (tokenValidationInterval) {
    clearInterval(tokenValidationInterval);
    tokenValidationInterval = null;
  }
};

// email management
export const getUserEmail = (): string | null => {
  return localStorage.getItem('userEmail');
};

export const setUserEmail = (email: string): void => {
  localStorage.setItem('userEmail', email);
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
