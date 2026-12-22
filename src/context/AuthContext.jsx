import { useState } from 'react'
import { AuthContext } from './authContext.js'
const USERS_KEY = 'marketplay-demo-users-v1'
const SESSION_KEY = 'marketplay-demo-session-v1'
const HASH_ITERATIONS = 120000

function readUsers() {
  const saved = window.localStorage.getItem(USERS_KEY)
  if (!saved) return []

  const users = JSON.parse(saved)
  if (
    !Array.isArray(users) ||
    !users.every(
      (user) =>
        user &&
        typeof user.id === 'string' &&
        typeof user.email === 'string' &&
        typeof user.name === 'string' &&
        typeof user.passwordHash === 'string' &&
        typeof user.salt === 'string',
    )
  ) {
    throw new Error('Saved demo accounts have an invalid format.')
  }
  return users
}

function publicUser(user) {
  if (!user) return null
  return { id: user.id, name: user.name, email: user.email }
}

function restoreSession() {
  try {
    const userId = window.localStorage.getItem(SESSION_KEY)
    if (!userId) return { user: null, error: '' }
    const user = readUsers().find((item) => item.id === userId)
    if (!user) {
      window.localStorage.removeItem(SESSION_KEY)
      return { user: null, error: '' }
    }
    return { user: publicUser(user), error: '' }
  } catch (error) {
    console.error('Unable to restore the demo sign-in session.', error)
    return {
      user: null,
      error: 'The local demo account could not be loaded in this browser.',
    }
  }
}

function encodeBytes(bytes) {
  return btoa(String.fromCharCode(...new Uint8Array(bytes)))
}

function decodeBytes(value) {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0))
}

async function hashPassword(password, salt) {
  if (!window.crypto?.subtle) {
    throw new Error('Secure browser cryptography is unavailable. Use a current browser on localhost or HTTPS.')
  }
  const key = await window.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const hash = await window.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: decodeBytes(salt),
      iterations: HASH_ITERATIONS,
    },
    key,
    256,
  )
  return encodeBytes(hash)
}

function passwordsMatch(left, right) {
  if (left.length !== right.length) return false
  let difference = 0
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index)
  }
  return difference === 0
}

function validatePassword(password) {
  return password.length >= 8 &&
    /[a-z]/.test(password) &&
    /[A-Z]/.test(password) &&
    /\d/.test(password)
}

export function AuthProvider({ children }) {
  const [initialSession] = useState(restoreSession)
  const [user, setUser] = useState(initialSession.user)
  const [storageError, setStorageError] = useState(initialSession.error)

  async function register({ name, email, password }) {
    const cleanedName = name.trim()
    const normalizedEmail = email.trim().toLowerCase()
    if (cleanedName.length < 2) throw new Error('Enter your name (at least 2 characters).')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      throw new Error('Enter a valid email address.')
    }
    if (!validatePassword(password)) {
      throw new Error('Use at least 8 characters with uppercase, lowercase, and a number.')
    }

    const users = readUsers()
    if (users.some((item) => item.email === normalizedEmail)) {
      throw new Error('An account with that email already exists in this browser.')
    }
    const salt = encodeBytes(window.crypto.getRandomValues(new Uint8Array(16)))
    const newUser = {
      id: window.crypto.randomUUID(),
      name: cleanedName,
      email: normalizedEmail,
      salt,
      passwordHash: await hashPassword(password, salt),
      createdAt: new Date().toISOString(),
    }
    users.push(newUser)
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users))
    window.localStorage.setItem(SESSION_KEY, newUser.id)
    setStorageError('')
    setUser(publicUser(newUser))
    return publicUser(newUser)
  }

  async function login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      throw new Error('Enter a valid email address.')
    }
    if (!password) throw new Error('Enter your password.')

    const existingUser = readUsers().find((item) => item.email === normalizedEmail)
    if (!existingUser) throw new Error('Email or password is incorrect.')
    const submittedHash = await hashPassword(password, existingUser.salt)
    if (!passwordsMatch(existingUser.passwordHash, submittedHash)) {
      throw new Error('Email or password is incorrect.')
    }

    window.localStorage.setItem(SESSION_KEY, existingUser.id)
    setStorageError('')
    setUser(publicUser(existingUser))
    return publicUser(existingUser)
  }

  function logout() {
    window.localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ user, storageError, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}
