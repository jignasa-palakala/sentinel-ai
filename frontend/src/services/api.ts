const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || 'http://127.0.0.1:8000'

export interface UserProfile {
  id: string
  full_name: string
  username: string
  email: string
  is_active: boolean
}

export interface LoginResponse {
  access_token: string
  token_type: string
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = sessionStorage.getItem('sentinel_token')
  const headers = new Headers(options.headers)
  if (options.body) headers.set('Content-Type', 'application/json')
  if (token) headers.set('Authorization', `Bearer ${token}`)

  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers })
  } catch {
    throw new Error('Unable to reach the SENTINEL AI API. Confirm the backend is running.')
  }

  if (!response.ok) {
    let message = 'The request could not be completed.'
    try {
      const body = await response.json() as { detail?: string | Array<{ msg?: string }> }
      if (typeof body.detail === 'string') message = body.detail
      else if (Array.isArray(body.detail) && body.detail[0]?.msg) message = body.detail[0].msg
    } catch {
      message = `Request failed (${response.status})`
    }
    throw new Error(message)
  }
  return response.json() as Promise<T>
}

export function registerUser(payload: { full_name: string; username: string; email: string; password: string }) {
  return request<UserProfile>('/register', { method: 'POST', body: JSON.stringify(payload) })
}

export function loginUser(payload: { email: string; password: string }) {
  return request<LoginResponse>('/login', { method: 'POST', body: JSON.stringify(payload) })
}

export function getMyProfile() {
  return request<UserProfile>('/users/me')
}
