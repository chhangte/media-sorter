interface StatusBarProps {
  filename: string
  currentIndex: number
  total: number
}

export function StatusBar({ filename, currentIndex, total }: StatusBarProps) {
  const remaining = Math.max(0, total - currentIndex)
  
  return (
    <div className="h-8 bg-[#0D0D0D] border-t border-gray-800 flex items-center justify-between px-4 text-xs text-gray-400 select-none">
      <div className="truncate flex-1 pr-4">{filename || 'Idle'}</div>
      <div className="flex gap-4">
        <span>File: {total > 0 ? currentIndex + 1 : 0} / {total}</span>
        <span>Remaining: {remaining}</span>
      </div>
    </div>
  )
}
