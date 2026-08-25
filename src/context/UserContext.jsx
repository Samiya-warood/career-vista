import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const STORAGE = {
  username: 'careervista_username',
  userType: 'careervista_user_type',
  session: 'careervista_session',
  quizHistory: 'careervista_quiz_history',
  notes: 'careervista_notes',
  preferences: 'careervista_preferences',
}

const DEFAULT_PREFERENCES = {
  emailUpdates: true,
  showRecentlyViewed: true,
  compactCards: false,
  preferredIndustry: 'all',
}

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [username, setUsername] = useLocalStorage(STORAGE.username, '')
  const [userType, setUserTypeValue] = useLocalStorage(STORAGE.userType, '')
  const [session, setSession] = useLocalStorage(STORAGE.session, null)
  const [quizHistory, setQuizHistory] = useLocalStorage(STORAGE.quizHistory, [])
  const [notes, setNotes] = useLocalStorage(STORAGE.notes, {})
  const [preferences, setPreferences] = useLocalStorage(STORAGE.preferences, DEFAULT_PREFERENCES)

  const login = useCallback(
    ({ email, name }) => {
      const displayName = name || (email ? email.split('@')[0] : 'Guest')
      const record = {
        email: email || '',
        name: displayName,
        signedInAt: new Date().toISOString(),
      }
      setUsername(displayName)
      setSession(record)
      return record
    },
    [setSession, setUsername]
  )

  const signup = useCallback(
    ({ name, email, type }) => {
      const record = {
        email: email || '',
        name: name || 'Guest',
        signedInAt: new Date().toISOString(),
      }
      setUsername(record.name)
      setSession(record)
      if (type) setUserTypeValue(type)
      return record
    },
    [setSession, setUserTypeValue, setUsername]
  )

  const logout = useCallback(() => {
    setSession(null)
  }, [setSession])

  const setUserType = useCallback(
    (type) => {
      setUserTypeValue(type)
    },
    [setUserTypeValue]
  )

  const addQuizResult = useCallback(
    (result) => {
      setQuizHistory((current) => [result, ...current].slice(0, 10))
    },
    [setQuizHistory]
  )

  const clearQuizHistory = useCallback(() => setQuizHistory([]), [setQuizHistory])

  const saveNote = useCallback(
    (key, value) => {
      setNotes((current) => {
        const next = { ...current }
        if (!value || !value.trim()) delete next[key]
        else next[key] = { text: value, updatedAt: new Date().toISOString() }
        return next
      })
    },
    [setNotes]
  )

  const removeNote = useCallback(
    (key) => {
      setNotes((current) => {
        const next = { ...current }
        delete next[key]
        return next
      })
    },
    [setNotes]
  )

  const updatePreferences = useCallback(
    (patch) => {
      setPreferences((current) => ({ ...current, ...patch }))
    },
    [setPreferences]
  )

  const value = useMemo(
    () => ({
      username,
      userType,
      session,
      isSignedIn: Boolean(session),
      quizHistory,
      latestQuizResult: quizHistory[0] || null,
      notes,
      preferences,
      login,
      signup,
      logout,
      setUserType,
      addQuizResult,
      clearQuizHistory,
      saveNote,
      removeNote,
      updatePreferences,
    }),
    [
      username,
      userType,
      session,
      quizHistory,
      notes,
      preferences,
      login,
      signup,
      logout,
      setUserType,
      addQuizResult,
      clearQuizHistory,
      saveNote,
      removeNote,
      updatePreferences,
    ]
  )

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) throw new Error('useUser must be used inside UserProvider')
  return context
}

export default UserContext
