import { describe, expect, it } from 'vitest';
import { createBlock } from './blocks';
import { COALESCE_MS, HISTORY_LIMIT, initHistory, reducer, slotToIndex } from './reducer';
import type { Action, History } from './reducer';
import type { Block, HeroBlock } from './types';

const run = (history: History, ...actions: Action[]) => actions.reduce(reducer, history);
const ids = (history: History) => history.present.map((block) => block.id);

const a = createBlock('hero');
const b = createBlock('features');
const c = createBlock('cta');
const start = () => initHistory([a, b, c]);

describe('add, remove, duplicate', () => {
  it('appends by default and inserts at an index', () => {
    const quote = createBlock('quote');
    expect(ids(run(start(), { type: 'add', block: quote }))).toEqual([a.id, b.id, c.id, quote.id]);
    expect(ids(run(start(), { type: 'add', block: quote, index: 1 }))).toEqual([a.id, quote.id, b.id, c.id]);
  });

  it('clamps an out-of-range insert index', () => {
    const quote = createBlock('quote');
    expect(ids(run(start(), { type: 'add', block: quote, index: 99 }))).toEqual([a.id, b.id, c.id, quote.id]);
  });

  it('removes a block and ignores an unknown id', () => {
    expect(ids(run(start(), { type: 'remove', id: b.id }))).toEqual([a.id, c.id]);
    const unchanged = start();
    expect(reducer(unchanged, { type: 'remove', id: 'nope' })).toBe(unchanged);
  });

  it('duplicates right after the original with a new id and new item ids', () => {
    const result = run(start(), { type: 'duplicate', id: b.id });
    expect(result.present).toHaveLength(4);
    const copy = result.present[2] as Extract<Block, { type: 'features' }>;
    const original = b as Extract<Block, { type: 'features' }>;
    expect(copy.id).not.toBe(original.id);
    expect(copy.heading).toBe(original.heading);
    expect(copy.items.map((item) => item.id)).not.toEqual(original.items.map((item) => item.id));
    expect(copy.items.map((item) => item.title)).toEqual(original.items.map((item) => item.title));
  });
});

describe('move', () => {
  it('moves a block to a new index', () => {
    expect(ids(run(start(), { type: 'move', id: c.id, to: 0 }))).toEqual([c.id, a.id, b.id]);
    expect(ids(run(start(), { type: 'move', id: a.id, to: 2 }))).toEqual([b.id, c.id, a.id]);
  });

  it('does nothing for a no-op or invalid move', () => {
    const history = start();
    expect(reducer(history, { type: 'move', id: a.id, to: 0 })).toBe(history);
    expect(reducer(history, { type: 'move', id: a.id, to: 5 })).toBe(history);
    expect(reducer(history, { type: 'move', id: 'nope', to: 1 })).toBe(history);
  });

  it('converts a drop slot to the right index', () => {
    // Dropping block 0 into slot 2 (between blocks 1 and 2) lands it at index 1.
    expect(slotToIndex(0, 2)).toBe(1);
    expect(slotToIndex(2, 0)).toBe(0);
    expect(slotToIndex(1, 1)).toBe(1);
    expect(slotToIndex(0, 3)).toBe(2);
  });
});

describe('update', () => {
  const edit = (history: History, id: string, text: string, time: number, key = `${id}:heading`) =>
    reducer(history, { type: 'update', id, patch: { heading: text }, key, time });

  it('changes only the targeted block and keeps other blocks identical in memory', () => {
    const result = edit(start(), a.id, 'Hello', 0);
    expect((result.present[0] as HeroBlock).heading).toBe('Hello');
    expect(result.present[1]).toBe(b);
    expect(result.present[2]).toBe(c);
  });

  it('merges quick edits to the same field into one undo step', () => {
    let history = edit(start(), a.id, 'H', 0);
    history = edit(history, a.id, 'He', 100);
    history = edit(history, a.id, 'Hel', 200);
    expect(history.past).toHaveLength(1);
    history = reducer(history, { type: 'undo' });
    expect((history.present[0] as HeroBlock).heading).toBe((a as HeroBlock).heading);
  });

  it('starts a new step after a pause or when the field changes', () => {
    let history = edit(start(), a.id, 'One', 0);
    history = edit(history, a.id, 'Two', COALESCE_MS + 1);
    expect(history.past).toHaveLength(2);
    history = edit(history, a.id, 'Three', COALESCE_MS + 50, `${a.id}:eyebrow`);
    expect(history.past).toHaveLength(3);
  });

  it('ignores an unknown id', () => {
    const history = start();
    expect(edit(history, 'nope', 'x', 0)).toBe(history);
  });
});

describe('undo and redo', () => {
  it('walks back and forward through changes', () => {
    const quote = createBlock('quote');
    let history = run(start(), { type: 'add', block: quote }, { type: 'remove', id: a.id });
    expect(ids(history)).toEqual([b.id, c.id, quote.id]);

    history = reducer(history, { type: 'undo' });
    expect(ids(history)).toEqual([a.id, b.id, c.id, quote.id]);
    history = reducer(history, { type: 'undo' });
    expect(ids(history)).toEqual([a.id, b.id, c.id]);
    history = reducer(history, { type: 'redo' });
    expect(ids(history)).toEqual([a.id, b.id, c.id, quote.id]);
  });

  it('clears the redo stack when something new happens', () => {
    let history = run(start(), { type: 'remove', id: a.id }, { type: 'undo' });
    expect(history.future).toHaveLength(1);
    history = reducer(history, { type: 'remove', id: b.id });
    expect(history.future).toHaveLength(0);
  });

  it('does nothing when there is nothing to undo or redo', () => {
    const history = start();
    expect(reducer(history, { type: 'undo' })).toBe(history);
    expect(reducer(history, { type: 'redo' })).toBe(history);
  });

  it('caps how much history it keeps', () => {
    let history = start();
    for (let i = 0; i < HISTORY_LIMIT + 20; i += 1) {
      history = reducer(history, { type: 'move', id: a.id, to: i % 2 === 0 ? 2 : 0 });
    }
    expect(history.past.length).toBe(HISTORY_LIMIT);
  });
});

describe('load', () => {
  it('replaces the page as one undoable step', () => {
    const loaded = [createBlock('quote')];
    let history = reducer(start(), { type: 'load', blocks: loaded });
    expect(history.present).toBe(loaded);
    history = reducer(history, { type: 'undo' });
    expect(ids(history)).toEqual([a.id, b.id, c.id]);
  });
});
