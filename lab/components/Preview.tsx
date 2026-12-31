import { useDeferredValue } from 'react';
import type { Block, Variant, Viewport } from '../state/types';
import { PageView } from './PageView';

const WIDTHS: Record<Viewport, string> = { desktop: 'Full width', tablet: '768 px', phone: '390 px' };

interface PreviewProps {
  blocks: Block[];
  viewport: Viewport;
  variant: Variant;
  selectedId: string | null;
  showRenders: boolean;
  onSelect: (id: string) => void;
}

export function Preview({ blocks, viewport, variant, selectedId, showRenders, onSelect }: PreviewProps) {
  // The preview lags one frame behind fast typing instead of blocking it. When the two
  // values differ, the preview is "stale" and dims slightly.
  const deferred = useDeferredValue(blocks);
  const stale = deferred !== blocks;

  return (
    <div className="preview">
      <p className="preview__caption">
        <span>Live preview</span>
        <span>{WIDTHS[viewport]}</span>
      </p>
      <div className="preview__stage">
        <div className={`preview__frame preview__frame--${viewport}`} data-stale={stale || undefined}>
          <PageView blocks={deferred} variant={variant} selectedId={selectedId} showRenders={showRenders} onSelect={onSelect} />
        </div>
      </div>
    </div>
  );
}
