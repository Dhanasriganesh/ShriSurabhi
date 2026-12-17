/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from 'firebase/auth'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { adminEmails, auth, db, firebaseReady } from '../firebase/config'
import { DEMO_ADMIN } from '../data/brand'
import { digest } from '../lib/hash'
import { friendlyError } from '../lib/format'
import { readJson, writeJson } from '../lib/storage'
import { KEYS, publicUser, readUsers, writeUsers } from '../services/db'

const AuthContext = createContext(null)

async function ensureDemoAdmin() {
  const users = readUsers()
  if (users.some((user) => user.email === DEMO_ADMIN.email)) return
  const passwordHash = await digest(DEMO_ADMIN.password)
  writeUsers([
    ...users,
    {
      uid: 'demo-admin',
      name: DEMO_ADMIN.name,
      email: DEMO_ADMIN.email,
      phone: '',
      role: 'admin',
      passwordHash,
      createdAt: Date.now(),
    },
  ])
}

export function AuthProvider({ children }) {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    let unsub = () => {}

    async function boot() {
      if (!firebaseReady) {
        await ensureDemoAdmin()
        const uid = readJson(KEYS.session, null)
        const found = readUsers().find((user) => user.uid === uid) || null
        if (alive) {
          setProfile(publicUser(found))
          setLoading(false)
        }
        return
      }

      unsub = onAuthStateChanged(auth, async (fbUser) => {
        if (!alive) return
        if (!fbUser) {
          setProfile(null)
          setLoading(false)
          return
        }
        const ref = doc(db, 'users', fbUser.uid)
        const snap = await getDoc(ref)
        const email = fbUser.email || ''
        const role = adminEmails.includes(email.toLowerCase()) ? 'admin' : 'customer'
        if (!snap.exists()) {
          const data = {
            name: fbUser.displayName || 'Guest',
            email,
            phone: '',
            role,
            createdAt: Date.now(),
          }
          await setDoc(ref, data)
          if (alive) setProfile({ uid: fbUser.uid, ...data })
        } else if (alive) {
          setProfile({ uid: fbUser.uid, ...snap.data() })
        }
        if (alive) setLoading(false)
      })
    }

    boot().catch(() => {
      if (alive) setLoading(false)
    })

    return () => {
      alive = false
      unsub()
    }
  }, [])

  const value = useMemo(() => {
    const isAdmin = profile?.role === 'admin'

    async function signUp({ name, email, password, phone }) {
      const cleanEmail = email.trim()
      const cleanName = name.trim()
      const cleanPhone = phone.trim()
      if (cleanName.length < 2) throw new Error('Please add your name.')
      if (password.length < 6) throw new Error('Use at least 6 characters.')

      if (!firebaseReady) {
        await ensureDemoAdmin()
        const users = readUsers()
        if (users.some((user) => user.email.toLowerCase() === cleanEmail.toLowerCase())) {
          throw new Error('An account with this email already exists.')
        }
        const next = {
          uid: `u-${crypto.randomUUID()}`,
          name: cleanName,
          email: cleanEmail.toLowerCase(),
          phone: cleanPhone,
          role: adminEmails.includes(cleanEmail.toLowerCase()) ? 'admin' : 'customer',
          passwordHash: await digest(password),
          createdAt: Date.now(),
        }
        writeUsers([...users, next])
        writeJson(KEYS.session, next.uid)
        setProfile(publicUser(next))
        return
      }

      try {
        const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password)
        await updateProfile(cred.user, { displayName: cleanName })
        const emailExact = cred.user.email || cleanEmail
        const role = adminEmails.includes(emailExact.toLowerCase()) ? 'admin' : 'customer'
        const data = {
          name: cleanName,
          email: emailExact,
          phone: cleanPhone,
          role,
          createdAt: Date.now(),
        }
        await setDoc(doc(db, 'users', cred.user.uid), data)
        setProfile({ uid: cred.user.uid, ...data })
      } catch (error) {
        throw new Error(friendlyError(error))
      }
    }

    async function signIn(email, password) {
      const cleanEmail = email.trim()
      if (!firebaseReady) {
        await ensureDemoAdmin()
        const found = readUsers().find((user) => user.email.toLowerCase() === cleanEmail.toLowerCase())
        const passwordHash = await digest(password)
        if (!found || found.passwordHash !== passwordHash) {
          throw new Error('That email and password do not match.')
        }
        writeJson(KEYS.session, found.uid)
        setProfile(publicUser(found))
        return
      }
      try {
        await signInWithEmailAndPassword(auth, cleanEmail, password)
      } catch (error) {
        throw new Error(friendlyError(error))
      }
    }

    async function signOut() {
      setProfile(null)
      if (!firebaseReady) {
        localStorage.removeItem(KEYS.session)
        return
      }
      await firebaseSignOut(auth)
    }

    async function updateAccount({ name, phone }) {
      if (!profile) return
      const next = { ...profile, name: name.trim(), phone: phone.trim() }
      if (next.name.length < 2) throw new Error('Please add your name.')
      if (!firebaseReady) {
        writeUsers(readUsers().map((user) => (user.uid === profile.uid ? { ...user, name: next.name, phone: next.phone } : user)))
        setProfile(next)
        return
      }
      await updateDoc(doc(db, 'users', profile.uid), { name: next.name, phone: next.phone })
      setProfile(next)
    }

    async function resetPassword(email) {
      if (!firebaseReady) {
        throw new Error('Password reset opens once Firebase is connected. This browser keeps its own sign-in.')
      }
      try {
        await sendPasswordResetEmail(auth, email.trim())
      } catch (error) {
        throw new Error(friendlyError(error))
      }
    }

    return {
      profile,
      loading,
      isAdmin,
      firebaseReady,
      signUp,
      signIn,
      signOut,
      updateAccount,
      resetPassword,
    }
  }, [profile, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
