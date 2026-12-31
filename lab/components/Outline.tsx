import { useState } from 'react';
import type { DragEvent, KeyboardEvent } from 'react';
import { BLOCK_META, isBlockType } from '../state/blocks';
import { slotToIndex } from '../state/reducer';
import type { Block, BlockType, Issue } from '../state/types';

function summary(block: Block): string {
  switch (block.type) {
    case 'hero':
      return block.heading || 'No heading';
    case 'features':
      return block.heading || `${block.items.length} features`;
    case 'stats':
      return block.items.map((item) => item.value).join(' · ') || 'No stats';
    case 'quote':
      return block.text || 'Empty quote';
    case 'cta':
      return block.heading || 'No heading';
  }
}

interface OutlineProps {
  blocks: Block[];
  selectedId: string | null;
  issues: Issue[];
  onSelect: (id: string) => void;
  onAdd: (type: BlockType, index: number) => void;
  onMove: (id: string, to: number) => void;
  onRemove: (id: string) => void;
  onDuplicate: (id: string) => void;
}

/**
 * The page as an ordered list. Reorder by dragging, or from the keyboard:
 * focus a block's name and press Alt with the up or down arrow. Delete removes it.
 */
export function Outline({ blocks, selectedId, issues, onSelect, onAdd, onMove, onRemove, onDuplicate }: OutlineProps) {
  const [slot, setSlot] = useState<number | null>(null);

  const dropOn = (event: DragEvent<HTMLElement>) => {
    event.preventDefault();
    const payload = event.dataTransfer.getData('text/plain');
    const target = slot ?? blocks.length;
    setSlot(null);

    if (payload.startsWith('new:')) {
      const type = payload.slice(4);
      if (isBlockType(type)) onAdd(type, target);
      return;
    }
    const from = blocks.findIndex((block) => block.id === payload);
    if (from >= 0) onMove(payload, slotToIndex(from, target));
  };

  const keyboard = (event: KeyboardEvent<HTMLButtonElement>, block: Block, index: number) => {
    if (event.altKey && event.key === 'ArrowUp') {
      event.preventDefault();
      onMove(block.id, index - 1);
    } else if (event.altKey && event.key === 'ArrowDown') {
      event.preventDefault();
      onMove(block.id, index + 1);
    } else if (event.key === 'Delete') {
      event.preventDefault();
      onRemove(block.id);
    }
  };

  return (
    <section aria-labelledby="outline-title">
      <h2 className="pane__title" id="outline-title">
        Page outline
      </h2>
      <p className="hint" id="outline-hint">
        Drag to reorder, or focus a block and press Alt with the up or down arrow. Delete removes it.
      </p>

      {blocks.length === 0 ? <p className="empty">No blocks yet. Add one above, or choose a template.</p> : null}

      <ol
        className="outline"
        onDragOver={(event) => {
          event.preventDefault();
          if (blocks.length === 0) setSlot(0);
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setSlot(null);
        }}
        onDrop={dropOn}
      >
        {blocks.map((block, index) => {
          const own = issues.filter((issue) => issue.blockId === block.id);
          const errors = own.filter((issue) => issue.severity === 'error').length;
          return (
            <li
              key={block.id}
              className="outline__item"
              data-selected={block.id === selectedId || undefined}
              data-drop={slot === index ? 'before' : slot === blocks.length && index === blocks.length - 1 ? 'after' : undefined}
              draggable
              onDragStart={(event) => {
                event.dataTransfer.setData('text/plain', block.id);
                event.dataTransfer.effectAllowed = 'move';
              }}
              onDragOver={(event) => {
                event.preventDefault();
                event.stopPropagation();
                const box = event.currentTarget.getBoundingClientRect();
                setSlot(event.clientY < box.top + box.height / 2 ? index : index + 1);
              }}
              onDragEnd={() => setSlot(null)}
            >
              <button
                type="button"
                className="outline__select"
                aria-current={block.id === selectedId || undefined}
                aria-describedby="outline-hint"
                onClick={() => onSelect(block.id)}
                onKeyDown={(event) => keyboard(event, block, index)}
              >
                <span className="outline__type">{BLOCK_META[block.type].label}</span>
                <span className="outline__summary">{summary(block)}</span>
                {own.length > 0 ? (
                  <span className="badge" data-severity={errors > 0 ? 'error' : 'warning'}>
                    {errors > 0 ? `${errors} error${errors > 1 ? 's' : ''}` : `${own.length} warning${own.length > 1 ? 's' : ''}`}
                  </span>
                ) : null}
              </button>
              <div className="outline__actions">
                <button type="button" className="icon-button" onClick={() => onMove(block.id, index - 1)} disabled={index === 0} aria-label={`Move ${BLOCK_META[block.type].label} up`}>
                  Up
                </button>
                <button type="button" className="icon-button" onClick={() => onMove(block.id, index + 1)} disabled={index === blocks.length - 1} aria-label={`Move ${BLOCK_META[block.type].label} down`}>
                  Down
                </button>
                <button type="button" className="icon-button" onClick={() => onDuplicate(block.id)} aria-label={`Duplicate ${BLOCK_META[block.type].label}`}>
                  Copy
                </button>
                <button type="button" className="icon-button icon-button--danger" onClick={() => onRemove(block.id)} aria-label={`Delete ${BLOCK_META[block.type].label}`}>
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
