// Everything a command or event handler needs, passed in instead of imported, so tests can fake it.

import type { Logger } from '../log.ts';
import type { SettingsStore } from '../store/settings.ts';
import type { DictEntries, DictionaryCache } from '../text/dictionary.ts';
import type { KokoroClient } from '../tts/kokoro.ts';
import type { Presets } from '../tts/presets.ts';
import type { SpeechMaker } from '../tts/speech.ts';
import type { Sessions } from '../voice/connection.ts';

export type BotContext = {
  log: Logger;
  settings: SettingsStore;
  presets: Presets;
  dictionary: DictEntries;
  // Each server's merged dictionary, kept until its /dict changes.
  dictionaries: DictionaryCache;
  sessions: Sessions;
  makeSpeech: SpeechMaker;
  // For /status.
  kokoro: Pick<KokoroClient, 'health'>;
};
