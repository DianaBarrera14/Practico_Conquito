// src/setupProxy.js
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  // Proxy for API calls (assuming your API is at /api)
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:5000', // Replace with your backend server URL
      changeOrigin: true,
      // Optionally, if your API requires authentication and you want to proxy it correctly,
      // you might need to handle credentials or tokens here.
    })
  );

  // Proxy for static uploaded files
  // This rule ensures that requests to /uploads/ are directed to where your static files are served.
  // It's crucial that this target serves the files directly without requiring authentication.
  app.use(
    '/uploads',
    createProxyMiddleware({
      target: 'http://localhost:5000', // Replace with the actual URL where your backend serves uploads
      changeOrigin: true,
      // If your backend serves static files from a different path (e.g., http://localhost:3001/public/uploads),
      // you might need a pathRewrite. For example:
      // pathRewrite: { '^/uploads': '/public/uploads' },
      // Ensure the target URL is where the files are *actually* located.
    })
  );
};