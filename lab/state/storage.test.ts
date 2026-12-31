// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { createBlock } from './blocks';
import { loadBlocks, parseBlocks, parseJson, saveBlocks, toJson } from './storage';
import { buildTemplate } from './templates';
import type { HeroBlock } from './types';

beforeEach(() => localStorage.clear());

describe('storage', () => {
  it('round-trips a page through localStorage', () => {
    const blocks = buildTemplate('studio');
    saveBlocks(blocks);
    expect(loadBlocks()).toEqual(blocks);
  });

  it('returns null when nothing is saved or the data is corrupt', () => {
    expect(loadBlocks()).toBeNull();
    localStorage.setItem('page-lab:v1', '{not json');
    expect(loadBlocks()).toBeNull();
  });

  it('round-trips through exported JSON', () => {
    const blocks = buildTemplate('launch');
    expect(parseJson(toJson(blocks))).toEqual(blocks);
  });

  it('accepts a bare array as well as the wrapped format', () => {
    const blocks = [createBlock('quote')];
    expect(parseJson(JSON.stringify(blocks))).toEqual(blocks);
  });

  it('rejects anything that is not a list of known blocks', () => {
    expect(parseBlocks({ type: 'hero' })).toBeNull();
    expect(parseBlocks([{ type: 'carousel' }])).toBeNull();
    expect(parseBlocks(['hero'])).toBeNull();
    expect(parseJson('42')).toBeNull();
  });

  it('fills missing fields with defaults and drops fields of the wrong type', () => {
    const defaults = createBlock('hero') as HeroBlock;
    const [block] = parseBlocks([{ type: 'hero', id: 'h1', heading: 'Kept', ctaLabel: 7, testEnabled: 'yes' }]) as [HeroBlock];
    expect(block.id).toBe('h1');
    expect(block.heading).toBe('Kept');
    expect(block.ctaLabel).toBe(defaults.ctaLabel);
    expect(block.testEnabled).toBe(false);
    expect(block.subheading).toBe(defaults.subheading);
  });

  it('keeps list items, gives them ids, and ignores junk entries', () => {
    const [block] = parseBlocks([{ type: 'stats', id: 's', items: [{ value: '1', label: 'One' }, 'junk', { id: 'x', value: '2', label: 'Two' }] }]) ?? [];
    expect(block?.type).toBe('stats');
    const items = block && block.type === 'stats' ? block.items : [];
    expect(items.map((item) => item.value)).toEqual(['1', '2']);
    expect(items[0]?.id).toBeTruthy();
    expect(items[1]?.id).toBe('x');
  });
});
