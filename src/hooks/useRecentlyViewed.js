import { useEffect } from 'react'
import { useRecentlyViewedContext } from '../context/RecentlyViewedContext'

export function useRecentlyViewed() {
  return useRecentlyViewedContext()
}

export function useTrackView(entry) {
  const { addItem } = useRecentlyViewedContext()
  const id = entry?.id
  const type = entry?.type
  const title = entry?.title
  const subtitle = entry?.subtitle
  const image = entry?.image
  const path = entry?.path

  useEffect(() => {
    if (!id || !type) return
    addItem({ id, type, title, subtitle, image, path })
  }, [addItem, id, type, title, subtitle, image, path])
}

export default useRecentlyViewed
