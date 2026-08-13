import { FolderDest } from '../../../shared/types/ipc'

interface ToolbarProps {
  sourceFolder: string | null
  folders: FolderDest[]
  onSelectSource: () => void
  onSelectFolder: (id: string) => void
  onAddFolder: () => void
}

const COLORS = [
  'bg-[var(--color-accent)] text-white',
  'bg-blue-600 text-white',
  'bg-green-600 text-white',
  'bg-yellow-600 text-white',
  'bg-red-600 text-white'
]

export function Toolbar({ sourceFolder, folders, onSelectSource, onSelectFolder, onAddFolder }: ToolbarProps) {
  return (
    <div className="h-14 bg-[var(--color-dark-surface)] border-b border-gray-800 flex items-center px-4 gap-4 text-sm select-none">
      <button onClick={onSelectSource} className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded transition-colors whitespace-nowrap cursor-pointer">
        {sourceFolder ? `Source: ${sourceFolder.split('\\').pop()}` : 'Open Source Folder'}
      </button>
      <div className="w-px h-6 bg-gray-700 mx-2"></div>
      
      {folders.map((folder, index) => {
        const colorClass = COLORS[index % COLORS.length]
        return (
          <button 
            key={folder.id} 
            onClick={() => onSelectFolder(folder.id)} 
            className={`px-3 py-1.5 ${colorClass} hover:opacity-90 rounded transition-opacity flex-1 overflow-hidden text-ellipsis whitespace-nowrap cursor-pointer`}
          >
            {folder.path ? `Folder ${folder.id}: ${folder.path.split('\\').pop()}` : `Set Folder ${folder.id}`}
          </button>
        )
      })}

      {folders.length < 5 && (
        <button 
          onClick={onAddFolder} 
          className="px-3 py-1.5 bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white rounded transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Folder
        </button>
      )}
    </div>
  )
}
