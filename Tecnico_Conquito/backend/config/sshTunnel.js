require('dotenv').config(); // Load .env

const tunnelSSH = require('tunnel-ssh');
const tunnel = tunnelSSH.default || tunnelSSH;

const config = {
  username: process.env.SSH_USER,
  host: process.env.SSH_HOST,
  port: Number(process.env.SSH_PORT) || 22,
  password: process.env.SSH_PASSWORD,
  dstHost: process.env.SSH_DST_HOST || '127.0.0.1',
  dstPort: Number(process.env.SSH_DST_PORT) || 3306,
  localHost: process.env.SSH_LOCAL_HOST || '127.0.0.1',
  localPort: Number(process.env.SSH_LOCAL_PORT) || 3307,
  keepAlive: true,
  autoClose: false,
};

function createTunnel() {
  return new Promise((resolve, reject) => {
    tunnel(config, (error, server) => {
      if (error) {
        console.error("❌ Error creating SSH tunnel:", error);
        return reject(error);
      }
      console.log("🛡️ SSH tunnel created successfully");
      resolve(server);
    });
  });
}

module.exports = createTunnel;
// This code sets up an SSH tunnel using the tunnel-ssh library.
// It reads configuration from environment variables and exports a function to create the tunnel.