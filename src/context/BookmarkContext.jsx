import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const STORAGE_KEY = 'careervista_bookmarks'

const EMPTY = { careers: [], resources: [], videos: [], podcasts: [], stories: [] }

const BookmarkContext = createContext(null)

export function BookmarkProvider({ children }) {
  const [bookmarks, setBookmarks] = useLocalStorage(STORAGE_KEY, EMPTY)

  const safe = useMemo(() => ({ ...EMPTY, ...bookmarks }), [bookmarks])

  const isBookmarked = useCallback(
    (type, id) => (safe[type] || []).includes(id),
    [safe]
  )

  const addBookmark = useCallback(
    (type, id) => {
      setBookmarks((current) => {
        const base = { ...EMPTY, ...current }
        if ((base[type] || []).includes(id)) return base
        return { ...base, [type]: [id, ...(base[type] || [])] }
      })
    },
    [setBookmarks]
  )

  const removeBookmark = useCallback(
    (type, id) => {
      setBookmarks((current) => {
        const base = { ...EMPTY, ...current }
        return { ...base, [type]: (base[type] || []).filter((item) => item !== id) }
      })
    },
    [setBookmarks]
  )

  const toggleBookmark = useCallback(
    (type, id) => {
      let added = false
      setBookmarks((current) => {
        const base = { ...EMPTY, ...current }
        const list = base[type] || []
        if (list.includes(id)) {
          added = false
          return { ...base, [type]: list.filter((item) => item !== id) }
        }
        added = true
        return { ...base, [type]: [id, ...list] }
      })
      return added
    },
    [setBookmarks]
  )

  const clearAll = useCallback(() => setBookmarks(EMPTY), [setBookmarks])

  const total = useMemo(
    () => Object.values(safe).reduce((sum, list) => sum + list.length, 0),
    [safe]
  )

  const value = useMemo(
    () => ({ bookmarks: safe, isBookmarked, addBookmark, removeBookmark, toggleBookmark, clearAll, total }),
    [safe, isBookmarked, addBookmark, removeBookmark, toggleBookmark, clearAll, total]
  )

  return <BookmarkContext.Provider value={value}>{children}</BookmarkContext.Provider>
}

export function useBookmarkContext() {
  const context = useContext(BookmarkContext)
  if (!context) throw new Error('useBookmarkContext must be used inside BookmarkProvider')
  return context
}

export default BookmarkContext
