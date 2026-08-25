import { useMemo } from 'react'
import { useBookmarkContext } from '../context/BookmarkContext'
import careers from '../data/careers.json'
import resources from '../data/resources.json'
import videos from '../data/videos.json'
import podcasts from '../data/podcasts.json'
import stories from '../data/stories.json'

const SOURCES = {
  careers,
  resources,
  videos,
  podcasts,
  stories,
}

function resolve(type, ids) {
  const source = SOURCES[type] || []
  return ids.map((id) => source.find((item) => item.id === id)).filter(Boolean)
}

export function useBookmarks() {
  const context = useBookmarkContext()
  const { bookmarks } = context

  const saved = useMemo(
    () => ({
      careers: resolve('careers', bookmarks.careers),
      resources: resolve('resources', bookmarks.resources),
      videos: resolve('videos', bookmarks.videos),
      podcasts: resolve('podcasts', bookmarks.podcasts),
      stories: resolve('stories', bookmarks.stories),
    }),
    [bookmarks]
  )

  return { ...context, saved }
}

export default useBookmarks
