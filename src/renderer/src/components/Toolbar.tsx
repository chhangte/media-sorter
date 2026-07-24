interface ToolbarProps {
  sourceFolder: string | null
  folderA: string | null
  folderB: string | null
  onSelectSource: () => void
  onSelectFolderA: () => void
  onSelectFolderB: () => void
}

export function Toolbar({ sourceFolder, folderA, folderB, onSelectSource, onSelectFolderA, onSelectFolderB }: ToolbarProps) {
  return (
    <div className="h-14 bg-[var(--color-dark-surface)] border-b border-gray-800 flex items-center px-4 gap-4 text-sm select-none">
      <button onClick={onSelectSource} className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded transition-colors whitespace-nowrap cursor-pointer">
        {sourceFolder ? `Source: ${sourceFolder.split('\\').pop()}` : 'Open Source Folder'}
      </button>
      <div className="w-px h-6 bg-gray-700 mx-2"></div>
      <button onClick={onSelectFolderA} className="px-3 py-1.5 bg-[var(--color-accent)] hover:opacity-90 rounded transition-opacity flex-1 overflow-hidden text-ellipsis whitespace-nowrap cursor-pointer">
        {folderA ? `Folder A: ${folderA.split('\\').pop()}` : 'Set Folder A'}
      </button>
      <button onClick={onSelectFolderB} className="px-3 py-1.5 bg-blue-600 hover:opacity-90 rounded transition-opacity flex-1 overflow-hidden text-ellipsis whitespace-nowrap cursor-pointer">
        {folderB ? `Folder B: ${folderB.split('\\').pop()}` : 'Set Folder B'}
      </button>
    </div>
  )
}
