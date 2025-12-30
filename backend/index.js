const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

const users = [
    { id: 1, name: 'Riccardo', email: 'riccardo@example.com' },
    { id: 2, name: 'Mario', email: 'mario@example.com' },
    { id: 3, name: 'Giulia', email: 'giulia@example.com' }
  ];

// Middleware
app.use(cors());
app.use(express.json());
// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Node.js + React API!' });
});

// Routers
const healthRouter = require('./routes/health');
const usersRouter = require('./routes/users')(users);

app.use('/api', healthRouter);
app.use('/api', usersRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}`);
});
