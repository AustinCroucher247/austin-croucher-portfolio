import { BLOCK_META, newId } from '../state/blocks';
import type { Block, HeroImage, PatchOf } from '../state/types';
import { ItemList, SelectField, TextField, ToggleField } from './fields';

const IMAGES: { value: HeroImage; label: string }[] = [
  { value: 'aurora', label: 'Aurora gradient' },
  { value: 'dusk', label: 'Dusk gradient' },
  { value: 'grid', label: 'Grid' },
  { value: 'none', label: 'No image' },
];

/** `key` groups rapid edits to one field into a single undo step. */
export type UpdateBlock = (id: string, patch: Record<string, unknown>, key: string) => void;

/**
 * Once a block has been narrowed to its type, `fieldSetter(block, onUpdate)('heading')` returns a
 * change handler whose value type comes from that block's own `heading` field, so a typo in a
 * field name, or the wrong kind of value, is a compile error.
 */
function fieldSetter<B extends Block>(block: B, onUpdate: UpdateBlock) {
  return <K extends keyof PatchOf<B> & string>(field: K) =>
    (value: PatchOf<B>[K]) =>
      onUpdate(block.id, { [field]: value }, `${block.id}:${field}`);
}

interface InspectorProps {
  block: Block | null;
  onUpdate: UpdateBlock;
}

export function Inspector({ block, onUpdate }: InspectorProps) {
  if (!block) {
    return <p className="empty">Select a block to edit it. Click one in the outline or in the preview.</p>;
  }

  return (
    // Keyed by block so switching blocks resets focus and any half-edited state.
    <div className="inspector" key={block.id}>
      <h2 className="pane__title">{BLOCK_META[block.type].label}</h2>
      <BlockFields block={block} onUpdate={onUpdate} />
    </div>
  );
}

function BlockFields({ block, onUpdate }: { block: Block; onUpdate: UpdateBlock }) {
  switch (block.type) {
    case 'hero': {
      const set = fieldSetter(block, onUpdate);
      return (
        <>
          <TextField label="Eyebrow" value={block.eyebrow} onChange={set('eyebrow')} />
          <TextField
            label="Heading"
            value={block.heading}
            onChange={set('heading')}
            help={`${block.heading.length} characters. Under 70 reads best on a phone.`}
          />
          <TextField label="Subheading" value={block.subheading} onChange={set('subheading')} multiline />
          <TextField label="Button label" value={block.ctaLabel} onChange={set('ctaLabel')} />
          <TextField
            label="Button link"
            value={block.ctaHref}
            onChange={set('ctaHref')}
            help="A path like /start, an anchor like #games, or a full https:// address."
          />
          <SelectField label="Image" value={block.image} options={IMAGES} onChange={set('image')} />
          {block.image !== 'none' ? (
            <TextField
              label="Image alt text"
              value={block.imageAlt}
              onChange={set('imageAlt')}
              help="Describe the image for someone who cannot see it."
            />
          ) : null}
          <fieldset className="items">
            <legend>A/B test</legend>
            <ToggleField
              label="Run a test on this hero"
              checked={block.testEnabled}
              onChange={set('testEnabled')}
              help="Visitors in bucket B see the fields below. Blank fields stay the same as A."
            />
            {block.testEnabled ? (
              <>
                <TextField label="Heading (B)" value={block.testHeading} onChange={set('testHeading')} />
                <TextField label="Button label (B)" value={block.testCtaLabel} onChange={set('testCtaLabel')} />
              </>
            ) : null}
          </fieldset>
        </>
      );
    }

    case 'features': {
      const set = fieldSetter(block, onUpdate);
      return (
        <>
          <TextField label="Heading" value={block.heading} onChange={set('heading')} />
          <ItemList
            noun="Feature"
            items={block.items}
            min={0}
            max={6}
            makeItem={() => ({ id: newId('item'), title: 'New feature', text: 'What it does, in a sentence.' })}
            onChange={set('items')}
            renderItem={(item, update, index) => (
              <>
                <TextField label={`Title ${index + 1}`} value={item.title} onChange={(title) => update({ title })} />
                <TextField label={`Text ${index + 1}`} value={item.text} onChange={(text) => update({ text })} multiline />
              </>
            )}
          />
        </>
      );
    }

    case 'stats': {
      const set = fieldSetter(block, onUpdate);
      return (
        <ItemList
          noun="Stat"
          items={block.items}
          min={0}
          max={4}
          makeItem={() => ({ id: newId('item'), value: '0', label: 'New stat' })}
          onChange={set('items')}
          renderItem={(item, update, index) => (
            <>
              <TextField label={`Value ${index + 1}`} value={item.value} onChange={(value) => update({ value })} />
              <TextField label={`Label ${index + 1}`} value={item.label} onChange={(label) => update({ label })} />
            </>
          )}
        />
      );
    }

    case 'quote': {
      const set = fieldSetter(block, onUpdate);
      return (
        <>
          <TextField label="Quote" value={block.text} onChange={set('text')} multiline />
          <TextField label="Author" value={block.author} onChange={set('author')} />
          <TextField label="Role" value={block.role} onChange={set('role')} />
        </>
      );
    }

    case 'cta': {
      const set = fieldSetter(block, onUpdate);
      return (
        <>
          <TextField label="Heading" value={block.heading} onChange={set('heading')} />
          <TextField label="Text" value={block.text} onChange={set('text')} multiline />
          <TextField label="Button label" value={block.buttonLabel} onChange={set('buttonLabel')} />
          <TextField
            label="Button link"
            value={block.buttonHref}
            onChange={set('buttonHref')}
            help="A path like /try, an anchor like #top, or a full https:// address."
          />
        </>
      );
    }
  }
}
