import type { Block, BlockType } from './types';

let counter = 0;

/** A short unique id. A counter keeps ids unique within a session; the random part keeps them unique across saves. */
export function newId(prefix = 'id'): string {
  counter += 1;
  return `${prefix}-${counter.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export const BLOCK_TYPES: readonly BlockType[] = ['hero', 'features', 'stats', 'quote', 'cta'];

export const BLOCK_META: Record<BlockType, { label: string; description: string }> = {
  hero: { label: 'Hero', description: 'Headline, subheading, button and image' },
  features: { label: 'Feature grid', description: 'Two to six short points' },
  stats: { label: 'Stats row', description: 'Two to four big numbers' },
  quote: { label: 'Quote', description: 'A testimonial with attribution' },
  cta: { label: 'Call to action', description: 'A closing prompt with a button' },
};

export const isBlockType = (value: unknown): value is BlockType =>
  typeof value === 'string' && (BLOCK_TYPES as readonly string[]).includes(value);

/** A new block with sensible starter content, so it never appears empty. */
export function createBlock(type: BlockType): Block {
  const id = newId(type);
  switch (type) {
    case 'hero':
      return {
        id,
        type,
        eyebrow: 'New release',
        heading: 'A headline that says it plainly',
        subheading: 'One or two sentences that tell a visitor what this is and who it is for.',
        ctaLabel: 'Get started',
        ctaHref: '/start',
        image: 'aurora',
        imageAlt: 'Abstract gradient from deep blue through violet to orange',
        testEnabled: false,
        testHeading: '',
        testCtaLabel: '',
      };
    case 'features':
      return {
        id,
        type,
        heading: 'What you get',
        items: [
          { id: newId('item'), title: 'Fast by default', text: 'Pages are built ahead of time and served from the edge.' },
          { id: newId('item'), title: 'Easy to edit', text: 'Editors change content without touching code.' },
          { id: newId('item'), title: 'Hard to break', text: 'Validation catches mistakes before they publish.' },
        ],
      };
    case 'stats':
      return {
        id,
        type,
        items: [
          { id: newId('item'), value: '99', label: 'Lighthouse score' },
          { id: newId('item'), value: '3×', label: 'Faster publishing' },
          { id: newId('item'), value: '0', label: 'Broken links' },
        ],
      };
    case 'quote':
      return {
        id,
        type,
        text: 'It is the first tool that made publishing feel calm.',
        author: 'A happy editor',
        role: 'Content lead',
      };
    case 'cta':
      return {
        id,
        type,
        heading: 'Ready when you are',
        text: 'Start with a template and make it yours in minutes.',
        buttonLabel: 'Try it',
        buttonHref: '/try',
      };
  }
}

/** A copy with fresh ids, including the ids of list items. */
export function cloneBlock(block: Block): Block {
  const id = newId(block.type);
  switch (block.type) {
    case 'features':
      return { ...block, id, items: block.items.map((item) => ({ ...item, id: newId('item') })) };
    case 'stats':
      return { ...block, id, items: block.items.map((item) => ({ ...item, id: newId('item') })) };
    default:
      return { ...block, id };
  }
}
