import { promises as fs } from 'fs';
import path from 'path';
import { app } from 'electron';
import { SessionState } from '../../shared/types/ipc';

const SESSION_FILE = path.join(app.getPath('userData'), 'session.json');

export async function saveSession(state: SessionState): Promise<void> {
  try {
    await fs.writeFile(SESSION_FILE, JSON.stringify(state, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save session:', err);
  }
}

export async function loadSession(): Promise<SessionState | null> {
  try {
    const data = await fs.readFile(SESSION_FILE, 'utf-8');
    return JSON.parse(data) as SessionState;
  } catch (err: any) {
    if (err.code !== 'ENOENT') {
      console.error('Failed to load session:', err);
    }
    return null;
  }
}
