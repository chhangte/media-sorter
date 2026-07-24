import { useState, useEffect, useCallback } from 'react'
import { MediaItem, MoveAction } from '../../shared/types/ipc'
import { Titlebar } from './components/Titlebar'
import { Toolbar } from './components/Toolbar'
import { MediaViewer } from './components/MediaViewer'
import { ActionToolbar } from './components/ActionToolbar'
import { StatusBar } from './components/StatusBar'
import { ThumbnailStrip } from './components/ThumbnailStrip'
import { motion, AnimatePresence } from 'framer-motion'

export default function App() {
  const [sourceFolder, setSourceFolder] = useState<string | null>(null)
  const [folderA, setFolderA] = useState<string | null>(null)
  const [folderB, setFolderB] = useState<string | null>(null)
  const [queue, setQueue] = useState<MediaItem[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const [isScanning, setIsScanning] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)

  // Load session on startup
  useEffect(() => {
    window.api.loadSession().then((session) => {
      if (session) {
        setSourceFolder(session.sourceFolder)
        setFolderA(session.folderA)
        setFolderB(session.folderB)
        setQueue(session.queue)
        setCurrentIndex(session.currentIndex)
      }
    })
  }, [])

  // Save session whenever relevant state changes
  useEffect(() => {
    window.api.saveSession({
      sourceFolder,
      folderA,
      folderB,
      queue,
      currentIndex
    })
  }, [sourceFolder, folderA, folderB, queue, currentIndex])

  const handleSelectSource = async (path?: string) => {
    const dir = path || await window.api.openDirectory()
    if (dir) {
      setSourceFolder(dir)
      setIsScanning(true)
      setScanProgress(0)
      window.api.onScanProgress((count) => setScanProgress(count))
      
      const files = await window.api.scanDirectory(dir)
      
      window.api.offScanProgress()
      setQueue(files)
      setCurrentIndex(0)
      setIsScanning(false)
    }
  }

  const handleSelectFolderA = async (path?: string) => {
    const dir = path || await window.api.openDirectory()
    if (dir) setFolderA(dir)
  }

  const handleSelectFolderB = async (path?: string) => {
    const dir = path || await window.api.openDirectory()
    if (dir) setFolderB(dir)
  }

  const currentItem = queue[currentIndex] || null
  const nextItem = queue[currentIndex + 1] || null

  const handleAction = useCallback(async (action: MoveAction) => {
    if (!currentItem) return
    if (action === 'A' && !folderA) { alert('Please select Folder A'); return; }
    if (action === 'B' && !folderB) { alert('Please select Folder B'); return; }

    const destDir = action === 'A' ? folderA : action === 'B' ? folderB : ''
    
    // Optimistic UI update
    setCurrentIndex(prev => prev + 1)
    
    try {
      await window.api.moveFile(currentItem.path, destDir as string, action)
    } catch (err) {
      console.error('Move failed:', err)
      setCurrentIndex(prev => prev - 1)
      alert('Failed to move file. See console for details.')
    }
  }, [currentItem, folderA, folderB])

  const handleUndo = useCallback(async () => {
    const result = await window.api.undoMove()
    if (result) {
      setCurrentIndex(prev => Math.max(0, prev - 1))
    }
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = async (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      const key = e.key.toLowerCase()

      if (key === 'a') {
        handleAction('A')
      } else if (key === 'b') {
        handleAction('B')
      } else if (e.code === 'Space' || key === 's' || e.key === 'ArrowRight') {
        handleAction('SKIP')
      } else if ((key === 'z' && e.ctrlKey) || e.key === 'ArrowLeft') {
        handleUndo()
      } else if (key === 'f') {
        await window.api.toggleFullscreen()
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleAction, handleUndo])

  // Global Drag and Drop Overlay
  const [isDragging, setIsDragging] = useState(false)
  useEffect(() => {
    const onDragOver = (e: DragEvent) => { e.preventDefault(); setIsDragging(true) }
    const onDragLeave = (e: DragEvent) => { 
      e.preventDefault()
      // Only set dragging to false if we leave the actual window, not child elements
      if (e.relatedTarget === null || (e.relatedTarget as HTMLElement).nodeName === 'HTML') {
        setIsDragging(false)
      }
    }
    const onDrop = (e: DragEvent) => { e.preventDefault(); setIsDragging(false) }

    window.addEventListener('dragover', onDragOver)
    window.addEventListener('dragleave', onDragLeave)
    window.addEventListener('drop', onDrop)
    
    return () => {
      window.removeEventListener('dragover', onDragOver)
      window.removeEventListener('dragleave', onDragLeave)
      window.removeEventListener('drop', onDrop)
    }
  }, [])

  const isComplete = queue.length > 0 && currentIndex >= queue.length

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-black text-white relative border-gray-800 border">
      <Titlebar />
      
      <Toolbar 
        sourceFolder={sourceFolder} 
        folderA={folderA} 
        folderB={folderB} 
        onSelectSource={() => handleSelectSource()}
        onSelectFolderA={() => handleSelectFolderA()}
        onSelectFolderB={() => handleSelectFolderB()}
      />
      
      {isScanning ? (
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin mb-4"></div>
          <h2 className="text-2xl font-bold">Scanning Folder...</h2>
          <p className="text-gray-400 mt-2">Found {scanProgress} supported media files</p>
        </div>
      ) : isComplete ? (
        <div className="flex-1 flex flex-col items-center justify-center">
          <svg className="w-24 h-24 text-[var(--color-success)] mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <h2 className="text-3xl font-bold mb-2">Sorting Complete!</h2>
          <p className="text-gray-400">All {queue.length} files have been sorted.</p>
        </div>
      ) : (
        <>
          <MediaViewer current={currentItem} next={nextItem} />
          <ThumbnailStrip queue={queue} currentIndex={currentIndex} />
        </>
      )}

      <ActionToolbar 
        onAction={handleAction} 
        onUndo={handleUndo} 
        disabled={!currentItem || isScanning} 
      />

      <StatusBar 
        filename={currentItem?.filename || (isScanning ? 'Scanning...' : '')} 
        currentIndex={currentIndex} 
        total={queue.length} 
      />

      {/* Drag Overlay */}
      <AnimatePresence>
        {isDragging && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-12 backdrop-blur-md"
          >
            <h2 className="text-4xl font-bold mb-12">Drop Folders Here</h2>
            <div className="flex gap-8 w-full max-w-4xl h-64">
              <DropZone 
                label="Set Source" 
                color="border-gray-500 hover:bg-gray-800 text-gray-400" 
                onDrop={(path) => { handleSelectSource(path); setIsDragging(false) }} 
              />
              <DropZone 
                label="Set Folder A" 
                color="border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:bg-opacity-20 text-[var(--color-accent)]" 
                onDrop={(path) => { handleSelectFolderA(path); setIsDragging(false) }} 
              />
              <DropZone 
                label="Set Folder B" 
                color="border-blue-600 hover:bg-blue-600 hover:bg-opacity-20 text-blue-500" 
                onDrop={(path) => { handleSelectFolderB(path); setIsDragging(false) }} 
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function DropZone({ label, color, onDrop }: { label: string, color: string, onDrop: (path: string) => void }) {
  return (
    <div 
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault()
        e.stopPropagation()
        const files = e.dataTransfer?.files
        if (files && files.length > 0) {
          onDrop((files[0] as any).path)
        }
      }}
      className={`flex-1 border-4 border-dashed rounded-xl flex items-center justify-center text-2xl font-bold transition-colors cursor-pointer ${color}`}
    >
      {label}
    </div>
  )
}
