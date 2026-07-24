import { promises as fs } from 'fs';
import path from 'path';
import { MediaItem } from '../../shared/types/ipc';

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp']);
const VIDEO_EXTENSIONS = new Set(['.mp4', '.mov', '.avi', '.mkv', '.webm']);

export async function scanDirectory(dir: string, onProgress: (count: number) => void): Promise<MediaItem[]> {
  const results: MediaItem[] = [];
  let count = 0;
  
  async function walk(currentDir: string) {
    try {
      const files = await fs.readdir(currentDir, { withFileTypes: true });
      
      for (const file of files) {
        const fullPath = path.join(currentDir, file.name);
        
        if (file.isDirectory()) {
          await walk(fullPath);
        } else {
          const ext = path.extname(file.name).toLowerCase();
          
          if (IMAGE_EXTENSIONS.has(ext)) {
            results.push({ path: fullPath, filename: file.name, type: 'image' });
            count++;
            if (count % 20 === 0) onProgress(count);
          } else if (VIDEO_EXTENSIONS.has(ext)) {
            results.push({ path: fullPath, filename: file.name, type: 'video' });
            count++;
            if (count % 20 === 0) onProgress(count);
          }
        }
      }
    } catch (err) {
      console.warn(`Failed to read directory ${currentDir}:`, err);
    }
  }

  await walk(dir);
  onProgress(count);

  // Natural sorting
  results.sort((a, b) => {
    return a.filename.localeCompare(b.filename, undefined, { numeric: true, sensitivity: 'base' });
  });

  return results;
}
