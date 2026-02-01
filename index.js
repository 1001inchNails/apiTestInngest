import express from 'express';
import { serve } from 'inngest/express';
import dotenv from 'dotenv';
import { inngestClient } from './inngest/client.js';
import { inngestFunctions } from './inngest/functions/telegram-notify.js';

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

// start inngest
app.use(
  '/api/inngest',
  serve({
    client: inngestClient,
    functions: inngestFunctions,
  })
);

app.get('/', (req, res) => {
  res.send('ola que ase');
});

app.get('/test', async (req, res) => {
  await inngestClient.send({
    name: 'test/telegram.message',
    data: {
      message: 'Test message from endpoint "/test"',
    },
  });
  res.send('Test process, sending message to Telegram bot');
});

app.listen(PORT, () => {
  console.log(`API on http://localhost:${PORT}`);
});