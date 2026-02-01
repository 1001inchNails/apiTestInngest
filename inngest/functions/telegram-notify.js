import inngestClient from '../client.js';
import { sendTelegramMessage } from '../../utils/telegram.js';

// inngest notify function
export const sendTelegramNotification = inngestClient.createFunction(
  { id: 'send-telegram-notification' },
  { event: 'test/telegram.message' },
  async ({ event }) => {
    const message = event.data.message;
    await sendTelegramMessage(message);
    return { success: true, message: 'Message sent' };
  }
);

export const inngestFunctions = [sendTelegramNotification];
