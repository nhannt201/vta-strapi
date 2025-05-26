/**
 * Media Static File Middleware
 * Serve các file từ /media/<filename> bằng cách đọc file từ thư mục uploads
 */

import { Context, Next } from 'koa';
import path from 'path';
import fs from 'fs';

// Simple MIME type mapping
const getMimeType = (filename: string): string => {
  const ext = path.extname(filename).toLowerCase();
  const mimeTypes: Record<string, string> = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.pdf': 'application/pdf',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.mp3': 'audio/mpeg',
    '.wav': 'audio/wav',
    '.txt': 'text/plain',
    '.json': 'application/json',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.html': 'text/html',
    '.xml': 'application/xml',
  };
  
  return mimeTypes[ext] || 'application/octet-stream';
};

export default (config: Record<string, unknown>, { strapi }: { strapi: { log: { debug: (message: string, ...args: unknown[]) => void } } }) => {
  return async (ctx: Context, next: Next) => {
    // Kiểm tra nếu request là cho /media/
    if (ctx.path.startsWith('/media/')) {
      const filename = ctx.path.replace('/media/', '');
      const uploadsPath = path.join(process.cwd(), 'public', 'uploads', filename);
      
      try {
        // Kiểm tra file có tồn tại trong thư mục uploads không
        if (fs.existsSync(uploadsPath)) {
          const stats = fs.statSync(uploadsPath);
          
          if (stats.isFile()) {
            // Đọc file và serve
            const fileBuffer = fs.readFileSync(uploadsPath);
            const mimeType = getMimeType(filename);
            
            ctx.type = mimeType;
            ctx.body = fileBuffer;
            ctx.set('Content-Length', stats.size.toString());
            ctx.set('Cache-Control', 'public, max-age=31536000'); // Cache for 1 year
            return;
          }
        }
      } catch (error) {
        strapi.log.debug('Error serving file from media endpoint:', error);
      }
    }
    
    await next();
  };
};
