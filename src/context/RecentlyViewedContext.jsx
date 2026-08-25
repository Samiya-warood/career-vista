import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const STORAGE_KEY = 'careervista_recently_viewed'
const MAX_ITEMS = 10

const RecentlyViewedContext = createContext(null)

export function RecentlyViewedProvider({ children }) {
  const [items, setItems] = useLocalStorage(STORAGE_KEY, [])

  const addItem = useCallback(
    (entry) => {
      if (!entry || !entry.id || !entry.type) return
      setItems((current) => {
        const withoutDuplicate = current.filter(
          (item) => !(item.id === entry.id && item.type === entry.type)
        )
        const next = [{ ...entry, viewedAt: new Date().toISOString() }, ...withoutDuplicate]
        return next.slice(0, MAX_ITEMS)
      })
    },
    [setItems]
  )

  const removeItem = useCallback(
    (type, id) => {
      setItems((current) => current.filter((item) => !(item.id === id && item.type === type)))
    },
    [setItems]
  )

  const clearAll = useCallback(() => setItems([]), [setItems])

  const value = useMemo(
    () => ({ items, addItem, removeItem, clearAll, max: MAX_ITEMS }),
    [items, addItem, removeItem, clearAll]
  )

  return <RecentlyViewedContext.Provider value={value}>{children}</RecentlyViewedContext.Provider>
}

export function useRecentlyViewedContext() {
  const context = useContext(RecentlyViewedContext)
  if (!context) throw new Error('useRecentlyViewedContext must be used inside RecentlyViewedProvider')
  return context
}

export default RecentlyViewedContext
