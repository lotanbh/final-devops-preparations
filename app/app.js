require('dotenv').config({ quiet: true });
const express = require('express');
const { connectDB, isDBConnected } = require('./db');
const Item = require('./models/item');

const app = express();
const PORT = process.env.PORT || 3001;

app.get('/', (req, res) => {
  res.send('Hello from final-dev app');
});

app.get('/health', (req, res) => {
  const up = isDBConnected();
  res.status(up ? 200 : 503).json({
    status: up ? 'ok' : 'error',
    db: up ? 'connected' : 'disconnected',
  });
});

app.get('/items', async (req, res) => {
  const items = await Item.find().lean();
  res.json(items);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

async function start() {
  await connectDB();
  app.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Startup failed:', err.message);
  process.exit(1);
});
