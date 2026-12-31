import { createBlock, newId } from './blocks';
import type { Block, CtaBlock, FeaturesBlock, HeroBlock, QuoteBlock, StatsBlock } from './types';

export type TemplateId = 'studio' | 'launch' | 'blank';

export const TEMPLATES: { id: TemplateId; label: string }[] = [
  { id: 'studio', label: 'Studio landing page' },
  { id: 'launch', label: 'Product launch' },
  { id: 'blank', label: 'Blank page' },
];

const hero = (patch: Partial<HeroBlock>): HeroBlock => ({ ...(createBlock('hero') as HeroBlock), ...patch });
const features = (patch: Partial<FeaturesBlock>): FeaturesBlock => ({ ...(createBlock('features') as FeaturesBlock), ...patch });
const stats = (patch: Partial<StatsBlock>): StatsBlock => ({ ...(createBlock('stats') as StatsBlock), ...patch });
const quote = (patch: Partial<QuoteBlock>): QuoteBlock => ({ ...(createBlock('quote') as QuoteBlock), ...patch });
const cta = (patch: Partial<CtaBlock>): CtaBlock => ({ ...(createBlock('cta') as CtaBlock), ...patch });

export function buildTemplate(id: TemplateId): Block[] {
  switch (id) {
    case 'studio':
      return [
        hero({
          eyebrow: 'Two games in development',
          heading: 'Small studio. Long nights. Two worlds.',
          subheading: 'A colony sim about bringing everyone home, and a horror game about a ward that should not exist.',
          ctaLabel: 'See the games',
          ctaHref: '#games',
          image: 'dusk',
          imageAlt: 'A sunset gradient over a dark horizon',
          testEnabled: true,
          testHeading: 'Two games, built in the open.',
          testCtaLabel: 'Read the devlog',
        }),
        features({
          heading: 'Every system serves the goal',
          items: [
            { id: newId('item'), title: 'Designate, do not puppet', text: 'Mark work and your crew claims it. The same queue runs one survivor or a colony.' },
            { id: newId('item'), title: 'Six regions, one world', text: 'A home map and five outposts simulate at the same time.' },
            { id: newId('item'), title: 'No health bar', text: 'Damage darkens the edge of the screen and slows you down.' },
          ],
        }),
        stats({
          items: [
            { id: newId('item'), value: '527', label: 'C# scripts' },
            { id: newId('item'), value: '420', label: 'Automated tests' },
            { id: newId('item'), value: '6', label: 'Regions at once' },
          ],
        }),
        quote({
          text: 'I did not move a single character, and it still felt like I was in charge.',
          author: 'A playtester',
          role: 'Colony sim fan',
        }),
        cta({
          heading: 'Follow along',
          text: 'The devlog covers the systems behind both games.',
          buttonLabel: 'Read the devlog',
          buttonHref: '/devlog',
        }),
      ];
    case 'launch':
      return [
        hero({
          eyebrow: 'Now in beta',
          heading: 'Plan the week in one place',
          subheading: 'A shared calendar, list and budget for two people who share a life.',
          ctaLabel: 'Join the beta',
          ctaHref: '/beta',
          image: 'aurora',
          imageAlt: 'Abstract gradient from deep blue through violet to orange',
        }),
        features({ heading: 'Built for two' }),
        cta({ heading: 'Join the beta', text: 'Free while we finish it.', buttonLabel: 'Request access', buttonHref: '/beta' }),
      ];
    case 'blank':
      return [];
  }
}
