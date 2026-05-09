const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Home page
app.get('/', (req, res) => {
  res.json({
    message: 'Hello! My DevOps App is running!',
    author: 'Nazim',
    version: '1.0.0'
  });
});

// Health check — Kubernetes and AWS use this
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Sample API endpoint
app.get('/api/users', (req, res) => {
  res.json([
    { id: 1, name: 'Nazim', role: 'DevOps Engineer' },
    { id: 2, name: 'Sarah', role: 'Developer' },
    { id: 3, name: 'Ali', role: 'QA Engineer' }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
