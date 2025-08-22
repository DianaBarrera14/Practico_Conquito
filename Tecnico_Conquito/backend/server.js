const express = require('express');
const cors = require('cors');
const path = require('path');
const sequelize = require('../backend/config/db'); // your Sequelize config
const createTunnel = require('../backend/config/sshTunnel'); // your tunnel function
const dataRoutes = require('./routes/routes');

const app = express();
const PORT = 5000; // or process.env.PORT

const USE_TUNNEL = process.env.USE_TUNNEL === 'true'; // control with env var

async function startServer() {
  try {
    // 1️⃣ If needed, create the SSH tunnel first
    if (USE_TUNNEL) {
      console.log('🔗 Creating SSH tunnel...');
      await createTunnel();
    } else {
      console.log('🚫 No SSH tunnel — direct DB connection.');
    }

    // 2️⃣ Test DB connection
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    // 3️⃣ Middleware & routes
    app.use(cors());
    app.use(express.json());
    app.use('/api', dataRoutes);
    app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

    // 4️⃣ Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
  }
}

startServer();
// This code sets up an Express server that connects to a MySQL database using Sequelize.
// It optionally creates an SSH tunnel for the database connection based on an environment variable.