import { useEffect, useRef, useState } from 'react';
import { parseJson, toJson } from '../state/storage';
import type { Block } from '../state/types';

interface JsonDialogProps {
  open: boolean;
  blocks: Block[];
  onClose: () => void;
  onImport: (blocks: Block[]) => void;
}

/**
 * Export the page as JSON, or paste JSON to replace it. Loaded on demand with React.lazy,
 * so none of this code is downloaded until someone opens the dialog.
 */
export default function JsonDialog({ open, blocks, onClose, onImport }: JsonDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      setText(toJson(blocks));
      setError(null);
      setCopied(false);
      element.showModal();
    }
    if (!open && element.open) element.close();
  }, [open, blocks]);

  const apply = () => {
    const parsed = parseJson(text);
    if (!parsed) {
      setError('That is not a valid page. It should be a list of blocks, each with a known type.');
      return;
    }
    onImport(parsed);
    onClose();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setError('Copying is blocked in this browser. Select the text and copy it by hand.');
    }
  };

  return (
    <dialog
      ref={dialog}
      className="dialog"
      aria-labelledby="json-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <h2 id="json-title">Page as JSON</h2>
      <p className="hint">Copy this to save the page, or paste a page here and press Replace page. Replacing can be undone.</p>
      <label className="sr-only" htmlFor="json-text">
        Page JSON
      </label>
      <textarea id="json-text" value={text} spellCheck={false} onChange={(event) => setText(event.target.value)} />
      {error ? (
        <p className="dialog__error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="dialog__actions">
        <button type="button" className="button button--small" onClick={copy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
        <button type="button" className="button button--small button--solid" onClick={apply}>
          Replace page
        </button>
        <button type="button" className="button button--small" onClick={onClose}>
          Close
        </button>
      </div>
    </dialog>
  );
}
