// عميل API لوحة الإدارة: نفس توكن التطبيق، بس كل المسارات تحت /api/admin
import { useEffect, useState } from 'react'

export const API_BASE = 'https://refaq-api.meebrain3.workers.dev'
const TOKEN_KEY = 'refaq.admin.token'

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function saveToken(token) {
  try {
    localStorage.setItem(TOKEN_KEY, token)
  } catch {
    /* ignore */
  }
}

export function clearToken() {
  try {
    localStorage.removeItem(TOKEN_KEY)
  } catch {
    /* ignore */
  }
}

// الواجهة دي بتستقبل الجلسة على #/auth?token=... — لازم نقراها قبل الـ router
export function takeTokenFromHash() {
  const hash = window.location.hash || ''
  const q = hash.indexOf('?')
  if (q === -1) return null
  const params = new URLSearchParams(hash.slice(q + 1))
  const token = params.get('token')
  if (!token) return null
  saveToken(token)
  const route = hash.slice(1, q) || '/auth'
  window.history.replaceState(null, '', `#${route}`)
  return token
}

export function signInUrl() {
  const back = `${window.location.origin}${window.location.pathname}#/auth`
  return `${API_BASE}/auth/google?return=${encodeURIComponent(back)}`
}

export async function apiFetch(path, options = {}) {
  const token = getToken()
  const headers = { ...(options.headers || {}) }
  if (token) headers.authorization = `Bearer ${token}`
  const isForm = options.body instanceof FormData
  if (options.body && !isForm && !headers['content-type']) headers['content-type'] = 'application/json'
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  const text = await res.text()
  const data = text ? JSON.parse(text) : null
  if (!res.ok) {
    const message = (data && (data.error_description || data.error)) || `HTTP ${res.status}`
    throw new Error(message)
  }
  return data
}

let state = { status: getToken() ? 'loading' : 'signed-out', admin: false, account: null, error: null }
let inflight = null
const listeners = new Set()

function publish(next) {
  state = next
  for (const listener of listeners) listener()
}

function load() {
  if (!getToken()) {
    publish({ status: 'signed-out', admin: false, account: null, error: null })
    return Promise.resolve()
  }
  if (inflight) return inflight
  inflight = apiFetch('/api/admin/me')
    .then((data) => publish({ status: 'signed-in', admin: Boolean(data.isAdmin), account: data.account, error: null }))
    .catch((error) => publish({ status: 'error', admin: false, account: null, error: error.message }))
  return inflight
}

export function useSession() {
  const [, bump] = useState(0)
  useEffect(() => {
    const listener = () => bump((n) => n + 1)
    listeners.add(listener)
    load()
    return () => {
      listeners.delete(listener)
    }
  }, [])
  return state
}

export function signOut() {
  clearToken()
  inflight = null
  publish({ status: 'signed-out', admin: false, account: null, error: null })
}
