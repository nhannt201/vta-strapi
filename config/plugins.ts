export default () => ({
   'strapi-cache': {
        enabled: true,
        config: {
            debug: true,
            provider: 'memory',
            ttl: 1000 * 60 * 60, // 1 hour
            max: 1000,
            size: 1024 * 1024 * 1024, // Maximum size of the cache (1 GB) (only for memory cache)
            allowStale: false,
            cacheableRoutes: [], // cache toàn bộ GET /api/*
            cacheHeaders: true,
            cacheAuthorizedRequests: true,
        },
        },

});
