async function handleEvent(client, event) {
  if (event.type === 'message' && event.message.type === 'text') {
    return handleTextMessage(client, event);
  }
  if (event.type === 'follow') {
    return handleFollow(client, event);
  }
  return null;
}

async function handleTextMessage(client, event) {
  const userMessage = event.message.text.trim();
  const replyText = buildReply(userMessage);

  return client.replyMessage({
    replyToken: event.replyToken,
    messages: [{ type: 'text', text: replyText }],
  });
}

async function handleFollow(client, event) {
  return client.replyMessage({
    replyToken: event.replyToken,
    messages: [
      {
        type: 'text',
        text: 'フォローありがとうございます！\nメッセージを送ってみてください。',
      },
    ],
  });
}

function buildReply(text) {
  const lower = text.toLowerCase();
  if (lower === 'こんにちは' || lower === 'hello' || lower === 'hi') {
    return 'こんにちは！何かお手伝いできますか？';
  }
  if (lower === 'ありがとう' || lower === 'thanks') {
    return 'どういたしまして！';
  }
  return `「${text}」と受け取りました！`;
}

module.exports = { handleEvent };
