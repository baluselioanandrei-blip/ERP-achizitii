// Logging in and out against the fake accounts in src/data/users.js.
// Rules: docs/specs/login.md.
// - Remember me: the session is kept in localStorage (survives closing the
//   browser); otherwise in sessionStorage (gone when the tab closes).
// - After 5 wrong passwords in a row for an account, it is locked; a
//   successful login before that resets the count. Until the Users page can
//   unlock accounts, the lock is kept in this browser (localStorage).
import { ref } from 'vue'
import { users } from '../data/users.js'

const SESSION_KEY = 'supplyme.session'
const FAILURES_KEY = 'supplyme.failedLogins'
export const MAX_FAILED_ATTEMPTS = 5

function readSession() {
  const saved = localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY)
  return saved ? JSON.parse(saved) : null
}

// One shared state for the whole app.
const currentUser = ref(readSession())

function readFailures() {
  return JSON.parse(localStorage.getItem(FAILURES_KEY) ?? '{}')
}

function writeFailures(failures) {
  localStorage.setItem(FAILURES_KEY, JSON.stringify(failures))
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export function useAuth() {
  // Resolves to { ok: true } or { ok: false, reason: 'invalid' | 'locked' }.
  async function login(email, password, remember) {
    await wait(400) // stands in for the server's answer
    const key = email.trim().toLowerCase()
    const account = users.find((u) => u.email === key)
    const failures = readFailures()

    if (account && (failures[key] ?? 0) >= MAX_FAILED_ATTEMPTS) {
      return { ok: false, reason: 'locked' }
    }
    if (!account || account.password !== password) {
      if (account) {
        failures[key] = (failures[key] ?? 0) + 1
        writeFailures(failures)
      }
      return { ok: false, reason: 'invalid' }
    }

    delete failures[key]
    writeFailures(failures)
    const session = { id: account.id, name: account.name, email: account.email, role: account.role }
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(SESSION_KEY)
    ;(remember ? localStorage : sessionStorage).setItem(SESSION_KEY, JSON.stringify(session))
    currentUser.value = session
    return { ok: true }
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(SESSION_KEY)
    currentUser.value = null
  }

  return { currentUser, login, logout }
}
