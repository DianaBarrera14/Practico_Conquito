module.exports = {
  apps: [
    {
      name: 'SISTEMA DE REGISTRO',
      script: 'server.js',
      autorestart: true,
      watch: false,
      max_restarts: 5,
      restart_delay: 5000, // 5 seconds

      // Only production variables
      env_production: {
        NODE_ENV: 'production',
        USE_TUNNEL: 'false',
        PORT: 5000,
        DB_HOST: 'localhost',
        DB_USER: 'root',
        DB_PASSWORD: 'password',
        DB_NAME: 'my_database',
        DB_PORT: 3306
      }
    }
  ]
};
