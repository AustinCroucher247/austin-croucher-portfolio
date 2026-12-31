import type { TemplateId } from '../state/templates';
import { TEMPLATES } from '../state/templates';
import type { Variant, Viewport } from '../state/types';

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

function Segmented<T extends string>({ label, value, options, onChange }: SegmentedProps<T>) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option.value} type="button" aria-pressed={option.value === value} onClick={() => onChange(option.value)}>
          {option.label}
        </button>
      ))}
    </div>
  );
}

interface ToolbarProps {
  canUndo: boolean;
  canRedo: boolean;
  viewport: Viewport;
  variant: Variant;
  showRenders: boolean;
  theme: 'light' | 'dark';
  onUndo: () => void;
  onRedo: () => void;
  onViewport: (value: Viewport) => void;
  onVariant: (value: Variant) => void;
  onShowRenders: (value: boolean) => void;
  onTemplate: (id: TemplateId) => void;
  onJson: () => void;
  onTheme: () => void;
}

export function Toolbar(props: ToolbarProps) {
  return (
    <div className="toolbar" role="toolbar" aria-label="Editor tools">
      <div className="toolbar__group">
        <button type="button" className="button button--small" onClick={props.onUndo} disabled={!props.canUndo} title="Undo (Ctrl+Z)">
          Undo
        </button>
        <button type="button" className="button button--small" onClick={props.onRedo} disabled={!props.canRedo} title="Redo (Ctrl+Shift+Z)">
          Redo
        </button>
      </div>

      <div className="toolbar__group">
        <Segmented
          label="Preview width"
          value={props.viewport}
          onChange={props.onViewport}
          options={[
            { value: 'desktop', label: 'Desktop' },
            { value: 'tablet', label: 'Tablet' },
            { value: 'phone', label: 'Phone' },
          ]}
        />
        <Segmented
          label="A/B test version"
          value={props.variant}
          onChange={props.onVariant}
          options={[
            { value: 'a', label: 'Version A' },
            { value: 'b', label: 'Version B' },
          ]}
        />
      </div>

      <div className="toolbar__group">
        <label className="check">
          <input type="checkbox" checked={props.showRenders} onChange={(event) => props.onShowRenders(event.target.checked)} />
          Show re-renders
        </label>
        <label className="sr-only" htmlFor="template-select">
          Load a template
        </label>
        <select id="template-select" value="" onChange={(event) => event.target.value && props.onTemplate(event.target.value as TemplateId)}>
          <option value="">Load a template…</option>
          {TEMPLATES.map((template) => (
            <option key={template.id} value={template.id}>
              {template.label}
            </option>
          ))}
        </select>
        <button type="button" className="button button--small" onClick={props.onJson}>
          JSON
        </button>
        <button type="button" className="button button--small" onClick={props.onTheme} aria-label={`Switch to ${props.theme === 'dark' ? 'light' : 'dark'} theme`}>
          {props.theme === 'dark' ? 'Dark' : 'Light'}
        </button>
      </div>
    </div>
  );
}
