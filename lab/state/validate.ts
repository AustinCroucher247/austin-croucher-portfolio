import type { Block, Issue } from './types';

/*
 * Publish checks, in the spirit of a CMS's validation rules. Errors block publishing;
 * warnings are worth a look. Each issue points at a block so the UI can jump to it.
 */

const LINK = /^(\/|https:\/\/|#|mailto:)/;
const blank = (value: string) => value.trim().length === 0;

export function validate(blocks: Block[]): Issue[] {
  const issues: Issue[] = [];
  const add = (blockId: string | null, severity: Issue['severity'], message: string, key: string) =>
    issues.push({ id: `${blockId ?? 'page'}:${key}`, blockId, severity, message });

  if (blocks.length === 0) {
    add(null, 'error', 'A page needs at least one section.', 'empty');
    return issues;
  }

  const heroes = blocks.filter((block) => block.type === 'hero');
  if (heroes.length > 1) add(null, 'warning', `This page has ${heroes.length} heroes. One is usually enough.`, 'many-heroes');
  if (blocks[0]?.type !== 'hero') add(blocks[0]?.id ?? null, 'warning', 'The page does not open with a hero.', 'no-hero-first');
  if (!blocks.some((block) => block.type === 'cta')) add(null, 'warning', 'There is no call to action on this page.', 'no-cta');

  for (const block of blocks) {
    switch (block.type) {
      case 'hero':
        if (blank(block.heading)) add(block.id, 'error', 'The hero needs a heading.', 'heading');
        else if (block.heading.length > 70) add(block.id, 'warning', 'The hero heading is long and will wrap badly on phones.', 'heading-long');
        if (block.image !== 'none' && blank(block.imageAlt)) add(block.id, 'error', 'The hero image needs alt text.', 'alt');
        if (!blank(block.ctaLabel) && !LINK.test(block.ctaHref)) add(block.id, 'error', 'The hero button needs a link that starts with /, #, or https://.', 'link');
        if (block.testEnabled && blank(block.testHeading) && blank(block.testCtaLabel)) {
          add(block.id, 'warning', 'The A/B test is on but version B is identical to A.', 'test');
        }
        break;

      case 'features':
        if (block.items.length < 2) add(block.id, 'error', 'A feature grid needs at least two items.', 'count');
        if (block.items.some((item) => blank(item.title))) add(block.id, 'error', 'Every feature needs a title.', 'titles');
        break;

      case 'stats':
        if (block.items.length < 2) add(block.id, 'error', 'A stats row needs at least two items.', 'count');
        if (block.items.some((item) => blank(item.value) || blank(item.label))) add(block.id, 'error', 'Every stat needs a value and a label.', 'fields');
        break;

      case 'quote':
        if (blank(block.text)) add(block.id, 'error', 'The quote is empty.', 'text');
        if (blank(block.author)) add(block.id, 'warning', 'The quote has no attribution.', 'author');
        break;

      case 'cta':
        if (blank(block.heading)) add(block.id, 'error', 'The call to action needs a heading.', 'heading');
        if (!LINK.test(block.buttonHref)) add(block.id, 'error', 'The button needs a link that starts with /, #, or https://.', 'link');
        break;
    }
  }

  return issues;
}
