import { MoveAction, FolderDest } from '../../../shared/types/ipc'

interface ActionToolbarProps {
  folders: FolderDest[]
  onAction: (action: MoveAction) => void
  onUndo: () => void
  disabled: boolean
}

const COLORS = [
  'bg-[var(--color-accent)] text-white',
  'bg-blue-600 text-white',
  'bg-green-600 text-white',
  'bg-yellow-600 text-white',
  'bg-red-600 text-white'
]

// Determine shortcut key for display
const getShortcut = (id: string) => id.toUpperCase()

export function ActionToolbar({ folders, onAction, onUndo, disabled }: ActionToolbarProps) {
  return (
    <div className="h-20 bg-[var(--color-dark-surface)] border-t border-gray-800 flex items-center justify-center gap-4 px-4 select-none overflow-x-auto">
      {folders.map((folder, index) => {
        const colorClass = COLORS[index % COLORS.length]
        return (
          <button 
            key={folder.id}
            disabled={disabled}
            onClick={() => onAction(folder.id)} 
            className={`cursor-pointer px-6 py-3 ${colorClass} hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold text-lg transition-opacity flex-shrink-0`}
          >
            Move {folder.id} <span className="text-sm font-normal opacity-70 ml-2">({getShortcut(folder.id)})</span>
          </button>
        )
      })}

      <button 
        disabled={disabled}
        onClick={() => onAction('SKIP')} 
        className="cursor-pointer px-6 py-3 bg-gray-600 hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold text-white transition-colors flex-shrink-0 ml-2">
        Skip <span className="text-sm font-normal opacity-70 ml-2">(Space)</span>
      </button>

      <div className="w-px h-10 bg-gray-700 mx-2 flex-shrink-0"></div>

      <button 
        onClick={onUndo} 
        className="cursor-pointer px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold text-white transition-colors flex-shrink-0">
        Undo <span className="text-sm font-normal opacity-70 ml-2">(Ctrl+Z)</span>
      </button>
    </div>
  )
}
