export default [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  // Custom middleware để serve file từ /media/ redirect tới /uploads/
  'global::media-static-file',
  'strapi::public',
  // Custom middleware để rewrite URL trong API response
  'global::media-url-rewriter',
];
