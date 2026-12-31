import { memo, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type {
  Block,
  CtaBlock,
  FeaturesBlock,
  HeroBlock,
  QuoteBlock,
  StatsBlock,
  Variant,
} from '../state/types';

/*
 * Renders a page from its blocks. Each block component is wrapped in React.memo, and the reducer
 * only replaces the block that was edited, so typing in one block re-renders only that block.
 * Turn on "Show re-renders" in the toolbar to watch the counters.
 */

interface WrapperProps {
  block: Block;
  selected: boolean;
  showRenders: boolean;
  onSelect: (id: string) => void;
  children: ReactNode;
}

function BlockFrame({ block, selected, showRenders, onSelect, children }: WrapperProps) {
  const element = useRef<HTMLDivElement>(null);
  const renders = useRef(0);

  // Counts every commit of this block, with no state of its own so counting never causes a render.
  useEffect(() => {
    renders.current += 1;
    element.current?.setAttribute('data-renders', String(renders.current));
  });

  return (
    <div
      ref={element}
      className="pv-block"
      data-selected={selected || undefined}
      data-show-renders={showRenders || undefined}
      onClick={() => onSelect(block.id)}
      role="presentation"
    >
      {children}
    </div>
  );
}

const stop = (event: { preventDefault: () => void }) => event.preventDefault();

function Hero({ block, variant, first }: { block: HeroBlock; variant: Variant; first: boolean }) {
  const testing = block.testEnabled && variant === 'b';
  const heading = (testing && block.testHeading) || block.heading;
  const ctaLabel = (testing && block.testCtaLabel) || block.ctaLabel;
  const Heading = first ? 'h1' : 'h2';

  return (
    <section className="pv-hero">
      <div className="pv-hero__text">
        {block.eyebrow ? <p className="pv-eyebrow">{block.eyebrow}</p> : null}
        <Heading>{heading || 'Untitled'}</Heading>
        {block.subheading ? <p className="pv-lede">{block.subheading}</p> : null}
        {ctaLabel ? (
          <a className="pv-button" href={block.ctaHref} onClick={stop}>
            {ctaLabel}
          </a>
        ) : null}
        {testing ? <span className="pv-pill">Version B</span> : null}
      </div>
      {block.image !== 'none' ? <div className="pv-hero__art" data-art={block.image} role="img" aria-label={block.imageAlt} /> : null}
    </section>
  );
}

function Features({ block }: { block: FeaturesBlock }) {
  return (
    <section className="pv-section">
      {block.heading ? <h2>{block.heading}</h2> : null}
      <ul className="pv-grid">
        {block.items.map((item, index) => (
          <li key={item.id}>
            <span className="pv-num">{String(index + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Stats({ block }: { block: StatsBlock }) {
  return (
    <section className="pv-section">
      <dl className="pv-stats">
        {block.items.map((item) => (
          <div key={item.id}>
            <dd>{item.value}</dd>
            <dt>{item.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Quote({ block }: { block: QuoteBlock }) {
  return (
    <section className="pv-section">
      <figure className="pv-quote">
        <blockquote>{block.text}</blockquote>
        {block.author ? (
          <figcaption>
            <strong>{block.author}</strong>
            {block.role ? <span>{block.role}</span> : null}
          </figcaption>
        ) : null}
      </figure>
    </section>
  );
}

function Cta({ block }: { block: CtaBlock }) {
  return (
    <section className="pv-section">
      <div className="pv-cta">
        <h2>{block.heading}</h2>
        {block.text ? <p>{block.text}</p> : null}
        {block.buttonLabel ? (
          <a className="pv-button" href={block.buttonHref} onClick={stop}>
            {block.buttonLabel}
          </a>
        ) : null}
      </div>
    </section>
  );
}

interface BlockViewProps {
  block: Block;
  variant: Variant;
  first: boolean;
  selected: boolean;
  showRenders: boolean;
  onSelect: (id: string) => void;
}

// memo compares props shallowly. `block` keeps its identity unless that block was edited.
const BlockView = memo(function BlockView({ block, variant, first, selected, showRenders, onSelect }: BlockViewProps) {
  let content: ReactNode;
  switch (block.type) {
    case 'hero':
      content = <Hero block={block} variant={variant} first={first} />;
      break;
    case 'features':
      content = <Features block={block} />;
      break;
    case 'stats':
      content = <Stats block={block} />;
      break;
    case 'quote':
      content = <Quote block={block} />;
      break;
    case 'cta':
      content = <Cta block={block} />;
      break;
  }
  return (
    <BlockFrame block={block} selected={selected} showRenders={showRenders} onSelect={onSelect}>
      {content}
    </BlockFrame>
  );
});

interface PageViewProps {
  blocks: Block[];
  variant: Variant;
  selectedId: string | null;
  showRenders: boolean;
  onSelect: (id: string) => void;
}

export function PageView({ blocks, variant, selectedId, showRenders, onSelect }: PageViewProps) {
  if (blocks.length === 0) {
    return (
      <div className="pv pv--empty">
        <p>This page is empty. Add a block from the palette.</p>
      </div>
    );
  }
  return (
    <div className="pv">
      {blocks.map((block, index) => (
        <BlockView
          key={block.id}
          block={block}
          variant={variant}
          first={index === 0}
          selected={block.id === selectedId}
          showRenders={showRenders}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
