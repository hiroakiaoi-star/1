require('dotenv').config();
const express = require('express');
const line = require('@line/bot-sdk');
const { handleEvent } = require('./handlers');

const config = {
  channelSecret: process.env.LINE_CHANNEL_SECRET,
  channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN,
};

const client = new line.messagingApi.MessagingApiClient({
  channelAccessToken: config.channelAccessToken,
});

const app = express();

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.post(
  '/webhook',
  line.middleware(config),
  async (req, res) => {
    try {
      const results = await Promise.all(
        req.body.events.map((event) => handleEvent(client, event))
      );
      res.json(results);
    } catch (err) {
      console.error(err);
      res.status(500).end();
    }
  }
);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`LINE bot server running on port ${PORT}`);
});
