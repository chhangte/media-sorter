import ffmpeg from 'fluent-ffmpeg'
import ffmpegInstaller from '@ffmpeg-installer/ffmpeg'
import path from 'path'
import { app } from 'electron'
import { createHash } from 'crypto'
import fs from 'fs'

// The installer path is provided by the @ffmpeg-installer/ffmpeg package.
// However, in production (asar packaged), this path might be slightly different 
// but the package handles finding the binary automatically in most cases.
ffmpeg.setFfmpegPath(ffmpegInstaller.path.replace('app.asar', 'app.asar.unpacked'))

const THUMBNAIL_DIR = path.join(app.getPath('userData'), 'thumbnails')

// Ensure thumbnail directory exists
if (!fs.existsSync(THUMBNAIL_DIR)) {
  fs.mkdirSync(THUMBNAIL_DIR, { recursive: true })
}

export function getVideoThumbnail(videoPath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const hash = createHash('md5').update(videoPath).digest('hex')
    const thumbnailPath = path.join(THUMBNAIL_DIR, `${hash}.png`)

    if (fs.existsSync(thumbnailPath)) {
      return resolve(thumbnailPath)
    }

    ffmpeg(videoPath)
      .on('end', () => {
        resolve(thumbnailPath)
      })
      .on('error', (err) => {
        console.error('Error generating thumbnail for', videoPath, err)
        // Fallback: If it fails, return the original video path or throw
        reject(err)
      })
      .screenshots({
        timestamps: [0], // 0 seconds, first frame
        folder: THUMBNAIL_DIR,
        filename: `${hash}.png`,
        size: '640x?' // Resize width to 640px, keep aspect ratio to save space and time
      })
  })
}
