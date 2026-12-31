import { cloneBlock } from './blocks';
import type { Block } from './types';

/*
 * Page state with undo and redo.
 *
 * `present` is the current list of blocks; `past` and `future` hold snapshots. Blocks are
 * treated as immutable: an edit replaces only the block that changed, so React.memo on the
 * preview can skip everything else.
 *
 * Typing in a field would otherwise create one undo step per keystroke, so edits that share a
 * `key` (the block and field) within COALESCE_MS merge into a single step.
 */

export interface History {
  past: Block[][];
  present: Block[];
  future: Block[][];
  lastKey: string | null;
  lastTime: number;
}

export type Action =
  | { type: 'add'; block: Block; index?: number }
  | { type: 'update'; id: string; patch: Record<string, unknown>; key: string; time: number }
  | { type: 'remove'; id: string }
  | { type: 'duplicate'; id: string }
  | { type: 'move'; id: string; to: number }
  | { type: 'load'; blocks: Block[] }
  | { type: 'undo' }
  | { type: 'redo' };

export const COALESCE_MS = 1000;
export const HISTORY_LIMIT = 100;

export const initHistory = (blocks: Block[]): History => ({
  past: [],
  present: blocks,
  future: [],
  lastKey: null,
  lastTime: 0,
});

function commit(history: History, present: Block[], key: string | null = null, time = 0): History {
  if (present === history.present) return history;

  if (key !== null && key === history.lastKey && time - history.lastTime < COALESCE_MS) {
    return { ...history, present, future: [], lastTime: time };
  }
  return {
    past: [...history.past, history.present].slice(-HISTORY_LIMIT),
    present,
    future: [],
    lastKey: key,
    lastTime: time,
  };
}

/**
 * Where a block ends up when it is dropped into insertion slot `slot`
 * (0 is before the first block, `length` is after the last).
 */
export function slotToIndex(from: number, slot: number): number {
  return from < slot ? slot - 1 : slot;
}

export function reducer(history: History, action: Action): History {
  const blocks = history.present;

  switch (action.type) {
    case 'add': {
      const at = Math.min(Math.max(action.index ?? blocks.length, 0), blocks.length);
      return commit(history, [...blocks.slice(0, at), action.block, ...blocks.slice(at)]);
    }

    case 'update': {
      if (!blocks.some((block) => block.id === action.id)) return history;
      const next = blocks.map((block) => (block.id === action.id ? ({ ...block, ...action.patch } as Block) : block));
      return commit(history, next, action.key, action.time);
    }

    case 'remove': {
      if (!blocks.some((block) => block.id === action.id)) return history;
      return commit(history, blocks.filter((block) => block.id !== action.id));
    }

    case 'duplicate': {
      const at = blocks.findIndex((block) => block.id === action.id);
      const original = blocks[at];
      if (!original) return history;
      return commit(history, [...blocks.slice(0, at + 1), cloneBlock(original), ...blocks.slice(at + 1)]);
    }

    case 'move': {
      const from = blocks.findIndex((block) => block.id === action.id);
      if (from < 0 || action.to < 0 || action.to >= blocks.length || from === action.to) return history;
      const next = [...blocks];
      const [moved] = next.splice(from, 1);
      if (!moved) return history;
      next.splice(action.to, 0, moved);
      return commit(history, next);
    }

    case 'load':
      return commit(history, action.blocks);

    case 'undo': {
      const previous = history.past[history.past.length - 1];
      if (!previous) return history;
      return {
        past: history.past.slice(0, -1),
        present: previous,
        future: [history.present, ...history.future],
        lastKey: null,
        lastTime: 0,
      };
    }

    case 'redo': {
      const [next, ...rest] = history.future;
      if (!next) return history;
      return {
        past: [...history.past, history.present],
        present: next,
        future: rest,
        lastKey: null,
        lastTime: 0,
      };
    }
  }
}
