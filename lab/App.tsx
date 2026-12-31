import { Suspense, lazy, useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import { Checks } from './components/Checks';
import { Inspector } from './components/Inspector';
import { Outline } from './components/Outline';
import { Palette } from './components/Palette';
import { Preview } from './components/Preview';
import { Toolbar } from './components/Toolbar';
import { useTheme } from './hooks/useTheme';
import { BLOCK_META, createBlock } from './state/blocks';
import { initHistory, reducer } from './state/reducer';
import { loadBlocks, saveBlocks } from './state/storage';
import { buildTemplate } from './state/templates';
import type { TemplateId } from './state/templates';
import type { Block, BlockType, Variant, Viewport } from './state/types';
import { validate } from './state/validate';

// The JSON dialog is only fetched when someone opens it.
const JsonDialog = lazy(() => import('./components/JsonDialog'));

type Pane = 'build' | 'preview' | 'inspect';

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

export default function App() {
  const [history, dispatch] = useReducer(reducer, undefined, () => initHistory(loadBlocks() ?? buildTemplate('studio')));
  const blocks = history.present;

  const [selectedId, setSelectedId] = useState<string | null>(() => blocks[0]?.id ?? null);
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [variant, setVariant] = useState<Variant>('a');
  const [showRenders, setShowRenders] = useState(false);
  const [pane, setPane] = useState<Pane>('build');
  const [jsonOpen, setJsonOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [theme, toggleTheme] = useTheme();

  // Derived, never stored: if the selected block is gone (after an undo, say), nothing is selected.
  const selected = useMemo(() => blocks.find((block) => block.id === selectedId) ?? null, [blocks, selectedId]);
  const issues = useMemo(() => validate(blocks), [blocks]);

  useEffect(() => saveBlocks(blocks), [blocks]);

  const announce = useCallback((text: string) => setMessage(text), []);

  const select = useCallback((id: string) => setSelectedId(id), []);

  const selectAndInspect = useCallback((id: string) => {
    setSelectedId(id);
    setPane('inspect');
  }, []);

  const add = useCallback(
    (type: BlockType, index?: number) => {
      const block = createBlock(type);
      dispatch(index === undefined ? { type: 'add', block } : { type: 'add', block, index });
      setSelectedId(block.id);
      announce(`Added ${BLOCK_META[type].label}`);
    },
    [announce]
  );

  const remove = useCallback(
    (id: string) => {
      const at = blocks.findIndex((block) => block.id === id);
      const removed = blocks[at];
      if (!removed) return;
      // Keep the selection nearby: the block that takes its place, or the one before it.
      const neighbour = blocks[at + 1] ?? blocks[at - 1] ?? null;
      dispatch({ type: 'remove', id });
      setSelectedId((current) => (current === id ? (neighbour?.id ?? null) : current));
      announce(`Deleted ${BLOCK_META[removed.type].label}`);
    },
    [blocks, announce]
  );

  const duplicate = useCallback(
    (id: string) => {
      dispatch({ type: 'duplicate', id });
      announce('Duplicated block');
    },
    [announce]
  );

  const move = useCallback(
    (id: string, to: number) => {
      const block = blocks.find((entry) => entry.id === id);
      if (!block || to < 0 || to >= blocks.length) return;
      dispatch({ type: 'move', id, to });
      announce(`Moved ${BLOCK_META[block.type].label} to position ${to + 1} of ${blocks.length}`);
    },
    [blocks, announce]
  );

  const update = useCallback(
    (id: string, patch: Record<string, unknown>, key: string) => dispatch({ type: 'update', id, patch, key, time: performance.now() }),
    []
  );

  const undo = useCallback(() => {
    dispatch({ type: 'undo' });
    announce('Undid the last change');
  }, [announce]);

  const redo = useCallback(() => {
    dispatch({ type: 'redo' });
    announce('Redid the change');
  }, [announce]);

  const loadTemplate = useCallback(
    (id: TemplateId) => {
      const next = buildTemplate(id);
      dispatch({ type: 'load', blocks: next });
      setSelectedId(next[0]?.id ?? null);
      announce('Loaded a template. You can undo this.');
    },
    [announce]
  );

  const importBlocks = useCallback(
    (next: Block[]) => {
      dispatch({ type: 'load', blocks: next });
      setSelectedId(next[0]?.id ?? null);
      announce('Replaced the page from JSON. You can undo this.');
    },
    [announce]
  );

  // Ctrl/Cmd+Z undoes, Ctrl/Cmd+Shift+Z or Ctrl+Y redoes. Inside a text field the browser's own undo wins.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isTyping(event.target) || !(event.ctrlKey || event.metaKey)) return;
      const key = event.key.toLowerCase();
      if (key === 'z' && !event.shiftKey) {
        event.preventDefault();
        undo();
      } else if ((key === 'z' && event.shiftKey) || key === 'y') {
        event.preventDefault();
        redo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [undo, redo]);

  return (
    <div className="lab">
      <header className="lab__bar">
        <a className="lab__back" href="/">
          <span aria-hidden="true">←</span> Portfolio
        </a>
        <div className="lab__title">
          <h1>Page Lab</h1>
          <p>A page builder in React and TypeScript</p>
        </div>
        <Toolbar
          canUndo={history.past.length > 0}
          canRedo={history.future.length > 0}
          viewport={viewport}
          variant={variant}
          showRenders={showRenders}
          theme={theme}
          onUndo={undo}
          onRedo={redo}
          onViewport={setViewport}
          onVariant={setVariant}
          onShowRenders={setShowRenders}
          onTemplate={loadTemplate}
          onJson={() => setJsonOpen(true)}
          onTheme={toggleTheme}
        />
      </header>

      <div className="lab__tabs" role="group" aria-label="Editor sections">
        {(['build', 'preview', 'inspect'] as const).map((name) => (
          <button key={name} type="button" aria-pressed={pane === name} onClick={() => setPane(name)}>
            {name === 'build' ? 'Build' : name === 'preview' ? 'Preview' : 'Edit block'}
          </button>
        ))}
      </div>

      <main className="lab__body" data-pane={pane}>
        <div className="pane pane--build">
          <Palette onAdd={(type) => add(type)} />
          <Outline
            blocks={blocks}
            selectedId={selected?.id ?? null}
            issues={issues}
            onSelect={selectAndInspect}
            onAdd={add}
            onMove={move}
            onRemove={remove}
            onDuplicate={duplicate}
          />
          <Checks issues={issues} onSelect={selectAndInspect} />
        </div>

        <div className="pane pane--preview">
          <Preview blocks={blocks} viewport={viewport} variant={variant} selectedId={selected?.id ?? null} showRenders={showRenders} onSelect={select} />
        </div>

        <div className="pane pane--inspect">
          <Inspector block={selected} onUpdate={update} />
        </div>
      </main>

      <div className="sr-only" role="status" aria-live="polite">
        {message}
      </div>

      <Suspense fallback={null}>
        {jsonOpen ? <JsonDialog open={jsonOpen} blocks={blocks} onClose={() => setJsonOpen(false)} onImport={importBlocks} /> : null}
      </Suspense>
    </div>
  );
}
