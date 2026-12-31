import { describe, expect, it } from 'vitest';
import { createBlock } from './blocks';
import { buildTemplate } from './templates';
import type { CtaBlock, FeaturesBlock, HeroBlock, StatsBlock } from './types';
import { validate } from './validate';

const messages = (blocks: Parameters<typeof validate>[0], severity?: 'error' | 'warning') =>
  validate(blocks)
    .filter((issue) => !severity || issue.severity === severity)
    .map((issue) => issue.message);

describe('validate', () => {
  it('passes the starter templates with no errors', () => {
    expect(messages(buildTemplate('studio'), 'error')).toEqual([]);
    expect(messages(buildTemplate('launch'), 'error')).toEqual([]);
  });

  it('requires at least one section', () => {
    expect(messages([])).toEqual(['A page needs at least one section.']);
  });

  it('requires alt text when the hero has an image, but not when it has none', () => {
    const hero = createBlock('hero') as HeroBlock;
    expect(messages([{ ...hero, imageAlt: '  ' }, createBlock('cta')], 'error')).toContain('The hero image needs alt text.');
    expect(messages([{ ...hero, imageAlt: '', image: 'none' }, createBlock('cta')], 'error')).toEqual([]);
  });

  it('flags an empty heading and a bad link', () => {
    const hero = { ...(createBlock('hero') as HeroBlock), heading: '', ctaHref: 'javascript:alert(1)' };
    const errors = messages([hero, createBlock('cta')], 'error');
    expect(errors).toContain('The hero needs a heading.');
    expect(errors.some((message) => message.includes('link'))).toBe(true);
  });

  it('accepts paths, anchors and https links but not other schemes', () => {
    const ok = (href: string) =>
      messages([createBlock('hero'), { ...(createBlock('cta') as CtaBlock), buttonHref: href }], 'error').length === 0;
    expect(ok('/devlog')).toBe(true);
    expect(ok('#games')).toBe(true);
    expect(ok('https://example.com')).toBe(true);
    expect(ok('http://example.com')).toBe(false);
    expect(ok('ftp://example.com')).toBe(false);
  });

  it('checks item counts and required item fields', () => {
    const features = createBlock('features') as FeaturesBlock;
    const stats = createBlock('stats') as StatsBlock;
    const few = messages([createBlock('hero'), { ...features, items: features.items.slice(0, 1) }, { ...stats, items: [] }, createBlock('cta')], 'error');
    expect(few).toContain('A feature grid needs at least two items.');
    expect(few).toContain('A stats row needs at least two items.');

    const untitled = { ...features, items: features.items.map((item, i) => (i === 0 ? { ...item, title: '' } : item)) };
    expect(messages([createBlock('hero'), untitled, createBlock('cta')], 'error')).toContain('Every feature needs a title.');
  });

  it('warns about structure without blocking publishing', () => {
    const warnings = messages([createBlock('quote')], 'warning');
    expect(warnings).toContain('The page does not open with a hero.');
    expect(warnings).toContain('There is no call to action on this page.');
    expect(messages([createBlock('quote')], 'error')).toEqual([]);
  });

  it('warns when an A/B test changes nothing', () => {
    const hero = { ...(createBlock('hero') as HeroBlock), testEnabled: true };
    expect(messages([hero, createBlock('cta')], 'warning')).toContain('The A/B test is on but version B is identical to A.');
  });

  it('points each issue at its block', () => {
    const hero = { ...(createBlock('hero') as HeroBlock), heading: '' };
    const issue = validate([hero, createBlock('cta')]).find((item) => item.message === 'The hero needs a heading.');
    expect(issue?.blockId).toBe(hero.id);
  });
});
