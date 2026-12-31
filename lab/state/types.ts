/*
 * The page model. A page is an ordered list of blocks, and a block is a
 * discriminated union on `type`, so TypeScript narrows the fields for us
 * wherever we switch on it.
 */

export type BlockType = 'hero' | 'features' | 'stats' | 'quote' | 'cta';

export type HeroImage = 'none' | 'aurora' | 'dusk' | 'grid';

export interface FeatureItem {
  id: string;
  title: string;
  text: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

interface BlockBase {
  id: string;
}

export interface HeroBlock extends BlockBase {
  type: 'hero';
  eyebrow: string;
  heading: string;
  subheading: string;
  ctaLabel: string;
  ctaHref: string;
  image: HeroImage;
  imageAlt: string;
  /** An A/B test: when on, visitors in bucket B see the two fields below instead. */
  testEnabled: boolean;
  testHeading: string;
  testCtaLabel: string;
}

export interface FeaturesBlock extends BlockBase {
  type: 'features';
  heading: string;
  items: FeatureItem[];
}

export interface StatsBlock extends BlockBase {
  type: 'stats';
  items: StatItem[];
}

export interface QuoteBlock extends BlockBase {
  type: 'quote';
  text: string;
  author: string;
  role: string;
}

export interface CtaBlock extends BlockBase {
  type: 'cta';
  heading: string;
  text: string;
  buttonLabel: string;
  buttonHref: string;
}

export type Block = HeroBlock | FeaturesBlock | StatsBlock | QuoteBlock | CtaBlock;

/** The editable fields of one block type: everything except its identity. */
export type PatchOf<B extends Block> = Partial<Omit<B, 'id' | 'type'>>;

export type Variant = 'a' | 'b';
export type Viewport = 'desktop' | 'tablet' | 'phone';
export type Severity = 'error' | 'warning';

export interface Issue {
  id: string;
  blockId: string | null;
  severity: Severity;
  message: string;
}
