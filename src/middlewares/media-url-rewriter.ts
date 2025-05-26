/**
 * Media URL Rewriter Middleware
 * Chuyển đổi URL từ /uploads/<filename> thành /media/<filename> trong API response
 */

import { Context, Next } from 'koa';

interface StrapiLogger {
  error: (message: string, error?: unknown) => void;
}

interface StrapiInstance {
  log: StrapiLogger;
}

export default (config: Record<string, unknown>, { strapi }: { strapi: StrapiInstance }) => {
  return async (ctx: Context, next: Next) => {
    await next();    // Chỉ xử lý response thành công với content-type JSON
    if (ctx.status >= 200 && ctx.status < 300 && ctx.response.type?.includes('application/json')) {
      try {
        let responseBody = ctx.body;
        
        if (responseBody) {
          // Chuyển đổi object thành string để có thể replace
          let bodyString = JSON.stringify(responseBody);
          
          // Replace tất cả các URL có pattern /uploads/ thành /media/
          bodyString = bodyString.replace(/\/uploads\//g, '/media/');
          
          // Parse lại thành object và gán vào response
          ctx.body = JSON.parse(bodyString);
        }
      } catch (error) {
        // Nếu có lỗi trong quá trình xử lý, log lỗi nhưng không làm crash ứng dụng
        strapi.log.error('Error in media-url-rewriter middleware:', error);
      }
    }
  };
};
