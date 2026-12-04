import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readStoredChat } from './chat-history.ts';

test('restores a saved conversation with its sources', () => {
  const chat = [
    { role: 'user', content: 'What is NPV?' },
    {
      role: 'assistant',
      content: 'Net present value.',
      sources: [{ filename: 'a.pdf', score: 0.5, text: 'NPV is', document_id: '1' }],
    },
  ];
  assert.deepEqual(readStoredChat(JSON.stringify(chat)), chat);
});

test('ignores missing or damaged storage', () => {
  assert.deepEqual(readStoredChat(null), []);
  assert.deepEqual(readStoredChat('not json'), []);
  assert.deepEqual(readStoredChat('{"role":"user"}'), []);
});

test('drops entries that are not messages', () => {
  const ok = { role: 'user', content: 'hi' };
  const raw = JSON.stringify([null, ok, { role: 'system', content: 'x' }, { role: 'assistant', content: 'y', sources: [null] }]);
  assert.deepEqual(readStoredChat(raw), [ok]);
});
