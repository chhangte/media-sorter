import { MoveAction } from '../../../shared/types/ipc'

interface ActionToolbarProps {
  onAction: (action: MoveAction) => void
  onUndo: () => void
  disabled: boolean
}

export function ActionToolbar({ onAction, onUndo, disabled }: ActionToolbarProps) {
  return (
    <div className="h-20 bg-[var(--color-dark-surface)] border-t border-gray-800 flex items-center justify-center gap-6 px-4 select-none">
      <button 
        disabled={disabled}
        onClick={() => onAction('A')} 
        className="cursor-pointer px-8 py-3 bg-[var(--color-accent)] hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold text-lg transition-opacity">
        Move A <span className="text-sm font-normal opacity-70 ml-2">(A)</span>
      </button>
      
      <button 
        disabled={disabled}
        onClick={() => onAction('B')} 
        className="cursor-pointer px-8 py-3 bg-blue-600 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold text-lg transition-opacity">
        Move B <span className="text-sm font-normal opacity-70 ml-2">(B)</span>
      </button>

      <button 
        disabled={disabled}
        onClick={() => onAction('SKIP')} 
        className="cursor-pointer px-6 py-3 bg-gray-600 hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors">
        Skip <span className="text-sm font-normal opacity-70 ml-2">(Space)</span>
      </button>

      <div className="w-px h-10 bg-gray-700 mx-2"></div>

      <button 
        onClick={onUndo} 
        className="cursor-pointer px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors">
        Undo <span className="text-sm font-normal opacity-70 ml-2">(Ctrl+Z)</span>
      </button>
    </div>
  )
}
