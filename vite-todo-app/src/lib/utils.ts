import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// API helper with auth header
export const apiRequest = async (url: string, options: RequestInit = {}): Promise<Response> => {
  const API_BASE_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('authToken')
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  }

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  })

  // Handle token expiration (401 Unauthorized)
  if (response.status === 401) {
    console.log('Token expired, logging out user')
    localStorage.removeItem('authToken')
    localStorage.removeItem('userEmail')
    window.location.href = '/login'
    throw new Error('Session expired. Please log in again.')
  }

  return response
}
