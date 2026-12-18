import { API_BASE_URL } from '@/config/api'

export class ApiError extends Error {
  constructor(message, status, payload) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.payload = payload
  }
}

let authToken = null
export const setAuthToken = (token) => {
  authToken = token
}

/**
 * Central fetch client. Base URL, JSON headers, error handling and response
 * parsing live here so future API modules do not duplicate transport logic.
 */
export async function apiClient(path, { method = 'GET', body, headers = {}, signal, ...rest } = {}) {
  if (!API_BASE_URL) {
    throw new ApiError(
      'No API base URL configured. This build is running in local demo mode.',
      0,
      null,
    )
  }

  const url = `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
  const requestHeaders = {
    Accept: 'application/json',
    ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    ...headers,
  }

  let response
  try {
    response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
      ...rest,
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new ApiError('Unable to reach the FOLIÉ service. Please try again.', 0, null)
  }

  const contentType = response.headers.get('content-type') || ''
  const payload = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : await response.text().catch(() => null)

  if (!response.ok) {
    const message =
      (payload && typeof payload === 'object' && (payload.message || payload.error)) ||
      `Request failed with status ${response.status}`
    throw new ApiError(message, response.status, payload)
  }

  return payload
}

export const api = {
  get: (path, options) => apiClient(path, { ...options, method: 'GET' }),
  post: (path, body, options) => apiClient(path, { ...options, method: 'POST', body }),
  put: (path, body, options) => apiClient(path, { ...options, method: 'PUT', body }),
  patch: (path, body, options) => apiClient(path, { ...options, method: 'PATCH', body }),
  delete: (path, options) => apiClient(path, { ...options, method: 'DELETE' }),
}

export default api
