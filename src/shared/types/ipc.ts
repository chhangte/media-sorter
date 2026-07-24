export interface MediaItem {
  path: string;
  filename: string;
  type: 'image' | 'video';
}

export interface SessionState {
  sourceFolder: string | null;
  folderA: string | null;
  folderB: string | null;
  currentIndex: number;
  queue: MediaItem[];
}

export type MoveAction = 'A' | 'B' | 'SKIP';

export interface MoveHistoryItem {
  originalPath: string;
  newPath: string;
  action: MoveAction;
}
