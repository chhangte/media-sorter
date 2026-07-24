import { MediaItem } from '../../../shared/types/ipc'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

function Thumbnail({ item, idx }: { item: MediaItem, idx: number }) {
  const [thumbUrl, setThumbUrl] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    if (item.type === 'image') {
      setThumbUrl(`file:///${item.path.replace(/\\/g, '/')}`)
    } else {
      window.api.getVideoThumbnail(item.path).then((thumbPath) => {
        if (active && thumbPath) {
          setThumbUrl(`file:///${thumbPath.replace(/\\/g, '/')}`)
        }
      })
    }
    return () => { active = false }
  }, [item])

  return (
    <motion.div 
      key={item.path} 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 0.85, y: 0 }}
      transition={{ delay: idx * 0.1 }}
      className="w-28 h-28 bg-gray-900 rounded-lg overflow-hidden border-2 border-gray-700 shadow-2xl relative flex items-center justify-center"
    >
      {thumbUrl ? (
        <img src={thumbUrl} className="w-full h-full object-cover" />
      ) : (
        <div className="w-6 h-6 border-2 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin"></div>
      )}
      {item.type === 'video' && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <svg className="w-8 h-8 text-white/80 drop-shadow-md" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
      )}
      <div className="absolute bottom-0 w-full bg-black/70 text-[10px] text-center py-1 truncate px-2 text-gray-200">
        {item.filename}
      </div>
      <div className="absolute top-1 right-1 bg-black/60 rounded px-1 text-[9px] font-bold">
        +{idx + 1}
      </div>
    </motion.div>
  )
}

interface ThumbnailStripProps {
  queue: MediaItem[]
  currentIndex: number
}

export function ThumbnailStrip({ queue, currentIndex }: ThumbnailStripProps) {
  const nextItems = queue.slice(currentIndex + 1, currentIndex + 4)

  if (nextItems.length === 0) return null

  return (
    <div className="absolute right-6 bottom-24 flex gap-4 z-10 select-none pointer-events-none">
      {nextItems.map((item, idx) => (
        <Thumbnail key={item.path} item={item} idx={idx} />
      ))}
    </div>
  )
}
