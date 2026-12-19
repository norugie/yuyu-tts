import { test } from 'node:test';
import assert from 'node:assert/strict';
import { describeAttachments, withAttachments } from '../../src/text/attachments.ts';

const file = (contentType: string | null, spoiler = false) => ({ contentType, spoiler });

const cases: [string, ReturnType<typeof file>[], string[], string][] = [
  ['nothing', [], [], ''],
  ['an image', [file('image/png')], [], 'an image'],
  ['a GIF', [file('image/gif')], [], 'a GIF'],
  ['a video', [file('video/mp4')], [], 'a video'],
  ['an audio clip', [file('audio/ogg')], [], 'an audio clip'],
  ['another file', [file('application/zip')], [], 'a file'],
  ['unknown type', [file(null)], [], 'a file'],
  ['two images', [file('image/png'), file('image/jpeg')], [], '2 images'],
  ['mixed kinds', [file('video/mp4'), file('image/png'), file('text/plain; charset=utf-8')], [], 'an image, a video and a file'],
  ['a spoiler hides the type', [file('image/png', true)], [], 'spoiler'],
  ['spoilers are counted', [file('image/png', true), file('video/mp4', true), file('image/png')], [], 'an image and 2 spoilers'],
  ['a sticker', [], ['wave'], 'sticker wave'],
  ['file and sticker', [file('image/png')], ['wave'], 'an image and sticker wave'],
];

for (const [name, attachments, stickers, expected] of cases) {
  test(`attachments: ${name}`, () => assert.equal(describeAttachments(attachments, stickers), expected));
}

test('attachments are said after the text, as their own sentence', () => {
  assert.equal(withAttachments('look at this', 'an image'), 'look at this. An image');
  assert.equal(withAttachments('look!', 'an image'), 'look! An image');
  assert.equal(withAttachments('', 'an image'), 'an image');
  assert.equal(withAttachments('hi', ''), 'hi');
});
