import { promises as fs } from 'fs';
import path from 'path';
import { MoveHistoryItem } from '../../shared/types/ipc';

const history: MoveHistoryItem[] = [];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function renameOrCopyWithRetry(source: string, dest: string, maxRetries = 15, delayMs = 100): Promise<void> {
  let copied = false;
  let lastErr: any;

  for (let i = 0; i < maxRetries; i++) {
    try {
      if (!copied) {
        try {
          await fs.rename(source, dest);
          return; // Success
        } catch (err: any) {
          if (err.code === 'EXDEV') {
            await fs.copyFile(source, dest);
            copied = true;
            await fs.unlink(source);
            return; // Success
          } else if (err.code === 'EBUSY' || err.code === 'EPERM') {
            lastErr = err;
            await delay(delayMs);
            continue;
          } else {
            throw err;
          }
        }
      } else {
        // Already copied, just retry unlink
        await fs.unlink(source);
        return; // Success
      }
    } catch (err: any) {
       if (err.code === 'EBUSY' || err.code === 'EPERM') {
          lastErr = err;
          await delay(delayMs);
       } else {
          throw err;
       }
    }
  }
  throw lastErr;
}

export async function moveFile(source: string, destinationDir: string, action: 'A' | 'B' | 'SKIP'): Promise<string> {
  if (action === 'SKIP') {
    history.push({ originalPath: source, newPath: source, action });
    return source;
  }

  const filename = path.basename(source);
  const destPath = path.join(destinationDir, filename);

  // Check if destination file already exists to prevent overwrite
  let finalDestPath = destPath;
  let counter = 1;
  while (true) {
    try {
      await fs.access(finalDestPath);
      // File exists, append counter
      const ext = path.extname(filename);
      const name = path.basename(filename, ext);
      finalDestPath = path.join(destinationDir, `${name} (${counter})${ext}`);
      counter++;
    } catch {
      // File does not exist, safe to move
      break;
    }
  }

  await renameOrCopyWithRetry(source, finalDestPath);

  history.push({ originalPath: source, newPath: finalDestPath, action });
  return finalDestPath;
}

export async function undoLastMove(): Promise<MoveHistoryItem | null> {
  const lastAction = history.pop();
  if (!lastAction) return null;

  if (lastAction.action === 'SKIP') {
    return lastAction;
  }

  try {
    await renameOrCopyWithRetry(lastAction.newPath, lastAction.originalPath);
  } catch (err) {
    // If undo fails, push it back so we don't lose the history
    history.push(lastAction);
    throw err;
  }

  return lastAction;
}
