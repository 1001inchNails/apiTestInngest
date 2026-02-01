import { Inngest } from 'inngest';

// supposedly, default is localhost:8288
// ingest client
export const inngestClient = new Inngest({
  id: 'telegram-bot-api',
  name: 'Telegram Bot API',
});

export default inngestClient;