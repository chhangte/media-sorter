import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
import { SessionState, MoveAction } from '../shared/types/ipc'

// Custom APIs for renderer
const api = {
  openDirectory: () => ipcRenderer.invoke('dialog:openDirectory'),
  scanDirectory: (dir: string) => ipcRenderer.invoke('scan-directory', dir),
  onScanProgress: (callback: (count: number) => void) => {
    ipcRenderer.on('scan-progress', (_, count) => callback(count))
  },
  offScanProgress: () => ipcRenderer.removeAllListeners('scan-progress'),
  moveFile: (source: string, destinationDir: string, action: MoveAction) => ipcRenderer.invoke('move-file', source, destinationDir, action),
  undoMove: () => ipcRenderer.invoke('undo-move'),
  saveSession: (state: SessionState) => ipcRenderer.invoke('save-session', state),
  loadSession: () => ipcRenderer.invoke('load-session'),
  toggleFullscreen: () => ipcRenderer.invoke('toggle-fullscreen'),
  getVideoThumbnail: (path: string) => ipcRenderer.invoke('get-video-thumbnail', path)
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
