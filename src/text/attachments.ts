// What to say for files and stickers. Pure functions. File names are never read.

export type AttachmentInfo = { contentType: string | null; spoiler: boolean };

// In the order they are said. Each is [one, many].
const KINDS = {
  image: ['an image', 'images'],
  gif: ['a GIF', 'GIFs'],
  video: ['a video', 'videos'],
  audio: ['an audio clip', 'audio clips'],
  file: ['a file', 'files'],
  spoiler: ['spoiler', 'spoilers'],
} as const;

type Kind = keyof typeof KINDS;

function kindOf({ contentType, spoiler }: AttachmentInfo): Kind {
  // A spoiler doesn't even say what it is.
  if (spoiler) return 'spoiler';
  const type = contentType?.toLowerCase() ?? '';
  if (type.startsWith('image/gif')) return 'gif';
  if (type.startsWith('image/')) return 'image';
  if (type.startsWith('video/')) return 'video';
  if (type.startsWith('audio/')) return 'audio';
  return 'file';
}

// ["a", "b", "c"] → "a, b and c"
function joinList(items: string[]): string {
  return items.length < 2 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;
}

// stickerNames are already cleaned up for speech. '' if there is nothing to announce.
export function describeAttachments(attachments: readonly AttachmentInfo[], stickerNames: readonly string[] = []): string {
  const counts = new Map<Kind, number>();
  for (const a of attachments) {
    const kind = kindOf(a);
    counts.set(kind, (counts.get(kind) ?? 0) + 1);
  }
  const parts: string[] = [];
  for (const kind of Object.keys(KINDS) as Kind[]) {
    const n = counts.get(kind);
    if (n !== undefined) parts.push(n === 1 ? KINDS[kind][0] : `${n} ${KINDS[kind][1]}`);
  }
  for (const name of stickerNames) parts.push(`sticker ${name}`.trim());
  return joinList(parts);
}

// The text first, then what came with it, as its own sentence.
export function withAttachments(text: string, description: string): string {
  if (description === '') return text;
  if (text === '') return description;
  const stop = /[.!?]$/.test(text) ? '' : '.';
  return `${text}${stop} ${description.charAt(0).toUpperCase()}${description.slice(1)}`;
}
