import { MediaItem } from '../../../shared/types/ipc'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface MediaViewerProps {
  current: MediaItem | null
  next: MediaItem | null
}

export function MediaViewer({ current, next }: MediaViewerProps) {
  const [thumbUrl, setThumbUrl] = useState<string | null>(null)

  const isUnsupportedVideo = current?.type === 'video' && current.filename.toLowerCase().endsWith('.mov')

  useEffect(() => {
    let active = true
    if (isUnsupportedVideo && current) {
      window.api.getVideoThumbnail(current.path).then(path => {
        if (active && path) setThumbUrl(`file:///${path.replace(/\\/g, '/')}`)
      })
    } else {
      setThumbUrl(null)
    }
    
    return () => { active = false }
  }, [current, isUnsupportedVideo])



  if (!current) {
    return <div className="flex-1 flex items-center justify-center text-gray-500">No media to display. Select folders and start sorting.</div>
  }

  const srcPath = `file:///${current.path.replace(/\\/g, '/')}`
  const nextPath = next ? `file:///${next.path.replace(/\\/g, '/')}` : null

  return (
    <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={current.path}
          initial={{ opacity: 0, scale: 0.98, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 1.02, x: -20 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="absolute w-full h-full flex items-center justify-center"
        >
          {current.type === 'image' ? (
            <img src={srcPath} className="w-full h-full object-contain" alt="Current Media" />
          ) : isUnsupportedVideo ? (
            <div className="relative w-full h-full flex items-center justify-center">
              {thumbUrl ? (
                 <img src={thumbUrl} className="w-full h-full object-contain" alt="Current Media" />
              ) : (
                <div className="w-12 h-12 border-4 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin"></div>
              )}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/50 rounded-full p-4 backdrop-blur-sm">
                <svg className="w-12 h-12 text-white/90 drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>
          ) : (
            <VideoPlayer src={srcPath} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Preload next item */}
      {next && nextPath && (
        <div style={{ display: 'none' }}>
          {next.type === 'image' ? <img key={nextPath} src={nextPath} /> : <VideoPlayer key={nextPath} src={nextPath} preload="auto" />}
        </div>
      )}
    </div>
  )
}

function VideoPlayer({ src, preload }: { src: string; preload?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // In React 18 Strict Mode, components mount, unmount, and remount. 
    // If the cleanup removed the src, React won't know to put it back because it thinks it hasn't changed.
    // We must manually restore it.
    if (video.getAttribute('src') !== src) {
      video.setAttribute('src', src)
    }

    video.load()
    if (!preload) {
      video.play().catch(() => {})
    }

    return () => {
      // Aggressively clear the source on unmount to release file locks
      if (video) {
        video.pause()
        video.removeAttribute('src')
        video.load()
      }
    }
  }, [src, preload])

  return (
    <video
      ref={videoRef}
      src={src}
      className="w-full h-full object-contain"
      autoPlay={!preload}
      loop
      muted
      controls={false}
      preload={preload}
    />
  )
}
