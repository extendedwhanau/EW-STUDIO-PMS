const assert = require('assert');
const { webhookBodyOk } = require('./studio-chat-notify');

assert.strictEqual(
  webhookBodyOk(200, JSON.stringify({
    ok: true,
    via: 'calendar+chat',
    chatFailed: [{ email: 'a@extendedwhanau.com', error: 'not found' }],
  })),
  true,
  'a calendar write stays successful when a chat note failed',
);

assert.strictEqual(
  webhookBodyOk(200, JSON.stringify({ ok: false, error: 'unauthorized' })),
  false,
);

assert.strictEqual(webhookBodyOk(502, '{"ok":true}'), false);
assert.strictEqual(webhookBodyOk(200, 'PMS webhook v9 relink moved chat'), true);

console.log('studio-chat-notify ok');
