export const DECK_SYNC_CHANNEL = 'riseup-deck-sync';
export const SYNC_PROTOCOL_VERSION = 2;

export type DeckSyncMessage =
  | {
      type: 'state';
      v: 2;
      n: number;
      theme: string;
      seq: number;
      from: string;
    }
  | {
      type: 'nav';
      v: 2;
      dir: 'next' | 'prev' | 'jump';
      n?: number;
      from: string;
    }
  | {
      type: 'request-state';
      v: 2;
      from: string;
    }
  | {
      type: 'theme';
      v?: number;
      id: string;
      from?: string;
    }
  | {
      type: 'slide';
      n: number;
      v?: number;
      seq?: number;
      from?: string;
    };

export function createSyncClientId(prefix: 'audience' | 'presenter'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export function parseDeckSyncMessage(raw: unknown): DeckSyncMessage | null {
  if (!raw || typeof raw !== 'object') return null;
  const msg = raw as Record<string, unknown>;
  if (typeof msg.v === 'number' && msg.v > SYNC_PROTOCOL_VERSION) return null;

  switch (msg.type) {
    case 'state':
      if (
        typeof msg.n === 'number' &&
        msg.n >= 1 &&
        msg.n <= 1000 &&
        typeof msg.theme === 'string' &&
        msg.theme.length <= 256 &&
        typeof msg.seq === 'number' &&
        msg.seq >= 0 &&
        typeof msg.from === 'string'
      ) {
        return {
          type: 'state',
          v: 2,
          n: msg.n,
          theme: msg.theme,
          seq: msg.seq,
          from: msg.from,
        };
      }
      return null;

    case 'nav':
      if (
        (msg.dir === 'next' || msg.dir === 'prev' || msg.dir === 'jump') &&
        typeof msg.from === 'string'
      ) {
        return {
          type: 'nav',
          v: 2,
          dir: msg.dir,
          n: typeof msg.n === 'number' ? msg.n : undefined,
          from: msg.from,
        };
      }
      return null;

    case 'request-state':
      if (typeof msg.from === 'string') {
        return { type: 'request-state', v: 2, from: msg.from };
      }
      return null;

    case 'theme':
      if (typeof msg.id === 'string' && msg.id.length <= 256) {
        return {
          type: 'theme',
          v: typeof msg.v === 'number' ? msg.v : 2,
          id: msg.id,
          from: typeof msg.from === 'string' ? msg.from : undefined,
        };
      }
      return null;

    case 'slide':
      if (typeof msg.n === 'number' && msg.n >= 1 && msg.n <= 1000) {
        return {
          type: 'slide',
          n: msg.n,
          v: typeof msg.v === 'number' ? msg.v : 1,
          seq: typeof msg.seq === 'number' ? msg.seq : undefined,
          from: typeof msg.from === 'string' ? msg.from : undefined,
        };
      }
      return null;

    default:
      return null;
  }
}
