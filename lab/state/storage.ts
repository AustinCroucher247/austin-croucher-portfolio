import { createBlock, isBlockType, newId } from './blocks';
import type { Block } from './types';

/*
 * Saving to localStorage, and loading from it (or from pasted JSON) safely.
 *
 * Stored data is untrusted: it may be from an older version, edited by hand, or corrupt.
 * So instead of casting, each block is rebuilt from a fresh default of its type, keeping
 * only values whose type matches. A missing or wrong field falls back to the default, and
 * an unknown block type rejects the whole document.
 */

const KEY = 'page-lab:v1';

type Json = Record<string, unknown>;
const isObject = (value: unknown): value is Json => typeof value === 'object' && value !== null && !Array.isArray(value);

function hydrateValue(template: unknown, raw: unknown): unknown {
  if (Array.isArray(template)) {
    const shape = template[0];
    if (!Array.isArray(raw) || !isObject(shape)) return template;
    return raw.filter(isObject).map((entry) => hydrateObject(shape, entry));
  }
  return typeof raw === typeof template ? raw : template;
}

function hydrateObject(template: Json, raw: Json): Json {
  const out: Json = {};
  for (const key of Object.keys(template)) out[key] = hydrateValue(template[key], raw[key]);
  // Items inside lists carry their own id; keep a real one, or make one.
  if ('id' in template) out['id'] = typeof raw['id'] === 'string' && raw['id'] ? raw['id'] : newId('item');
  return out;
}

/** Turns unknown data into blocks, or null if it is not a page. */
export function parseBlocks(value: unknown): Block[] | null {
  if (!Array.isArray(value)) return null;
  const blocks: Block[] = [];
  for (const entry of value) {
    if (!isObject(entry) || !isBlockType(entry['type'])) return null;
    blocks.push(hydrateObject(createBlock(entry['type']) as unknown as Json, entry) as unknown as Block);
  }
  return blocks;
}

export function parseJson(text: string): Block[] | null {
  try {
    const data: unknown = JSON.parse(text);
    return parseBlocks(isObject(data) ? data['blocks'] : data);
  } catch {
    return null;
  }
}

export function loadBlocks(): Block[] | null {
  try {
    const stored = localStorage.getItem(KEY);
    return stored ? parseJson(stored) : null;
  } catch {
    return null;
  }
}

export function saveBlocks(blocks: Block[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: 1, blocks }));
  } catch {
    /* storage unavailable or full: the page just will not be remembered */
  }
}

export const toJson = (blocks: Block[]): string => JSON.stringify({ version: 1, blocks }, null, 2);
