require('dotenv').config();  // Load .env

const { Sequelize } = require('sequelize');

const useTunnel = process.env.USE_TUNNEL === 'true';

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST || '127.0.0.1',
    port: useTunnel ? process.env.DB_PORT_DEV : process.env.DB_PORT_PROD,
    dialect: 'mysql',
    logging: false,
  }
);

module.exports = sequelize;
// This code sets up a Sequelize instance to connect to a MySQL database.
// It uses environment variables to configure the connection, including an optional SSH tunnel.