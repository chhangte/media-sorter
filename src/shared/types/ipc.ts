export interface MediaItem {
  path: string;
  filename: string;
  type: 'image' | 'video';
}

export interface FolderDest {
  id: string; // 'A', 'B', 'C', 'D', 'E'
  path: string | null;
}

export interface SessionState {
  sourceFolder: string | null;
  folderA?: string | null; // Keep for migration of old sessions
  folderB?: string | null; // Keep for migration of old sessions
  folders?: FolderDest[]; // The new array format
  currentIndex: number;
  queue: MediaItem[];
}

export type MoveAction = string; // e.g. 'A', 'B', 'C', 'D', 'E' or 'SKIP'

export interface MoveHistoryItem {
  originalPath: string;
  newPath: string;
  action: MoveAction;
}
