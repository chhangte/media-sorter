export function Titlebar() {
  return (
    <div 
      className="h-10 w-full bg-[#121212] select-none flex items-center px-4 border-b border-gray-800" 
      style={{ WebkitAppRegion: 'drag' } as any}
    >
      <div className="flex items-center gap-2">
        <svg className="w-5 h-5 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span className="text-sm font-semibold text-gray-300 tracking-wide">MediaSorter</span>
      </div>
      {/* The native OS buttons will overlay on the right side automatically because of titleBarOverlay */}
    </div>
  )
}
