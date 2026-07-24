import { electronAPI } from '@electron-toolkit/preload'
import { MediaItem, SessionState, MoveAction, MoveHistoryItem } from '../shared/types/ipc'

export interface API {
  openDirectory: () => Promise<string | null>;
  scanDirectory: (dir: string) => Promise<MediaItem[]>;
  onScanProgress: (callback: (count: number) => void) => void;
  offScanProgress: () => void;
  moveFile: (source: string, destinationDir: string, action: MoveAction) => Promise<string>;
  undoMove: () => Promise<MoveHistoryItem | null>;
  saveSession: (state: SessionState) => Promise<void>;
  loadSession: () => Promise<SessionState | null>;
  toggleFullscreen: () => Promise<void>;
  getVideoThumbnail: (path: string) => Promise<string | null>;
}

declare global {
  interface Window {
    electron: typeof electronAPI
    api: API
  }
}
