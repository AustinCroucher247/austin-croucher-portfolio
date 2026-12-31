import { BLOCK_META, BLOCK_TYPES } from '../state/blocks';
import type { BlockType } from '../state/types';

interface PaletteProps {
  onAdd: (type: BlockType) => void;
}

/** Block types to add. Each can be dragged onto the outline, or added with its button. */
export function Palette({ onAdd }: PaletteProps) {
  return (
    <section aria-labelledby="palette-title">
      <h2 className="pane__title" id="palette-title">
        Add a block
      </h2>
      <ul className="palette">
        {BLOCK_TYPES.map((type) => (
          <li
            key={type}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData('text/plain', `new:${type}`);
              event.dataTransfer.effectAllowed = 'copy';
            }}
          >
            <button type="button" onClick={() => onAdd(type)} aria-label={`Add ${BLOCK_META[type].label}`}>
              <strong>{BLOCK_META[type].label}</strong>
              <span>{BLOCK_META[type].description}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
