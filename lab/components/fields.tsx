import { useId } from 'react';
import type { ReactNode } from 'react';

/*
 * Small controlled form controls. Each one wires its label and help text to the input
 * with real ids, so screen readers announce "Heading, edit, <help text>".
 */

interface FieldShellProps {
  label: string;
  help?: string | undefined;
  children: (ids: { inputId: string; helpId: string | undefined }) => ReactNode;
}

function FieldShell({ label, help, children }: FieldShellProps) {
  const inputId = useId();
  const helpId = help ? `${inputId}-help` : undefined;
  return (
    <div className="field">
      <label htmlFor={inputId}>{label}</label>
      {children({ inputId, helpId })}
      {help ? (
        <p className="field__help" id={helpId}>
          {help}
        </p>
      ) : null}
    </div>
  );
}

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  help?: string;
  multiline?: boolean;
  placeholder?: string;
}

export function TextField({ label, value, onChange, help, multiline, placeholder }: TextFieldProps) {
  return (
    <FieldShell label={label} help={help}>
      {({ inputId, helpId }) =>
        multiline ? (
          <textarea
            id={inputId}
            aria-describedby={helpId}
            value={value}
            rows={3}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
          />
        ) : (
          <input
            id={inputId}
            aria-describedby={helpId}
            type="text"
            value={value}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
          />
        )
      }
    </FieldShell>
  );
}

interface SelectFieldProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  help?: string;
}

export function SelectField<T extends string>({ label, value, options, onChange, help }: SelectFieldProps<T>) {
  return (
    <FieldShell label={label} help={help}>
      {({ inputId, helpId }) => (
        <select id={inputId} aria-describedby={helpId} value={value} onChange={(event) => onChange(event.target.value as T)}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </FieldShell>
  );
}

interface ToggleFieldProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  help?: string;
}

export function ToggleField({ label, checked, onChange, help }: ToggleFieldProps) {
  const id = useId();
  const helpId = help ? `${id}-help` : undefined;
  return (
    <div className="field field--toggle">
      <input id={id} type="checkbox" aria-describedby={helpId} checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <label htmlFor={id}>{label}</label>
      {help ? (
        <p className="field__help" id={helpId}>
          {help}
        </p>
      ) : null}
    </div>
  );
}

interface ItemListProps<T extends { id: string }> {
  noun: string;
  items: T[];
  min: number;
  max: number;
  makeItem: () => T;
  onChange: (items: T[]) => void;
  renderItem: (item: T, update: (patch: Partial<T>) => void, index: number) => ReactNode;
}

/** An editable list with add and remove, shared by the feature grid and the stats row. */
export function ItemList<T extends { id: string }>({ noun, items, min, max, makeItem, onChange, renderItem }: ItemListProps<T>) {
  return (
    <fieldset className="items">
      <legend>
        {noun}s <span>({items.length})</span>
      </legend>
      <ul>
        {items.map((item, index) => (
          <li key={item.id}>
            <div className="items__fields">
              {renderItem(item, (patch) => onChange(items.map((entry) => (entry.id === item.id ? { ...entry, ...patch } : entry))), index)}
            </div>
            <button
              type="button"
              className="icon-button"
              onClick={() => onChange(items.filter((entry) => entry.id !== item.id))}
              disabled={items.length <= min}
              aria-label={`Remove ${noun.toLowerCase()} ${index + 1}`}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="button button--small" onClick={() => onChange([...items, makeItem()])} disabled={items.length >= max}>
        Add {noun.toLowerCase()}
      </button>
    </fieldset>
  );
}
