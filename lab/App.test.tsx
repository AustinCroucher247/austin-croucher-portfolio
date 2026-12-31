// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset['theme'];
});
afterEach(cleanup);

const outline = () => document.querySelector('.outline') as HTMLElement;
const outlineTypeLabels = () => Array.from(outline().querySelectorAll('.outline__type')).map((node) => node.textContent);

describe('Page Lab', () => {
  it('starts with the studio template, with the hero selected and nothing to undo', () => {
    render(<App />);
    expect(outlineTypeLabels()).toEqual(['Hero', 'Feature grid', 'Stats row', 'Quote', 'Call to action']);
    expect(screen.getByRole('heading', { level: 2, name: 'Hero' })).toBeTruthy();
    expect((screen.getByRole('button', { name: 'Undo' }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText('Ready to publish')).toBeTruthy();
  });

  it('adds a block, selects it, and undoes and redoes it', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Add Quote' }));
    expect(outlineTypeLabels()).toHaveLength(6);
    expect(screen.getByRole('heading', { level: 2, name: 'Quote' })).toBeTruthy();

    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(outlineTypeLabels()).toHaveLength(5);

    await user.click(screen.getByRole('button', { name: 'Redo' }));
    expect(outlineTypeLabels()).toHaveLength(6);
  });

  it('edits the heading, shows it in the preview, and undoes the whole edit in one step', async () => {
    const user = userEvent.setup();
    render(<App />);

    const field = screen.getByLabelText('Heading');
    await user.clear(field);
    await user.type(field, 'Hello lab');
    expect(document.querySelector('.pv h1')?.textContent).toBe('Hello lab');

    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(document.querySelector('.pv h1')?.textContent).toBe('Small studio. Long nights. Two worlds.');
  });

  it('flags missing alt text and clears the error when it is fixed', async () => {
    const user = userEvent.setup();
    render(<App />);

    const alt = screen.getByLabelText('Image alt text');
    await user.clear(alt);
    expect(screen.getByText('1 error to fix before publishing')).toBeTruthy();
    expect(screen.getByText('The hero image needs alt text.')).toBeTruthy();

    await user.type(alt, 'A gradient');
    expect(screen.getByText('Ready to publish')).toBeTruthy();
  });

  it('switches the hero to its B version and shows a marker', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Version B' }));
    expect(document.querySelector('.pv h1')?.textContent).toBe('Two games, built in the open.');
    expect(document.querySelector('.pv-pill')?.textContent).toBe('Version B');
  });

  it('moves a block with the keyboard and announces it', async () => {
    const user = userEvent.setup();
    render(<App />);

    // The row also has Move, Copy and Delete buttons; the block's own button is the one with its summary.
    const selectButtons = Array.from(outline().querySelectorAll<HTMLButtonElement>('.outline__select'));
    const features = selectButtons.find((button) => button.textContent?.includes('Feature grid'));
    if (!features) throw new Error('Feature grid not found in the outline');
    features.focus();
    await user.keyboard('{Alt>}{ArrowUp}{/Alt}');

    expect(outlineTypeLabels()[0]).toBe('Feature grid');
    expect(screen.getByRole('status').textContent).toBe('Moved Feature grid to position 1 of 5');
  });

  it('deletes a block and selects its neighbour', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Delete Hero' }));
    expect(outlineTypeLabels()).toEqual(['Feature grid', 'Stats row', 'Quote', 'Call to action']);
    expect(screen.getByRole('heading', { level: 2, name: 'Feature grid' })).toBeTruthy();
  });

  it('remembers the page between visits', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await user.click(screen.getByRole('button', { name: 'Delete Quote' }));
    unmount();

    render(<App />);
    expect(outlineTypeLabels()).toEqual(['Hero', 'Feature grid', 'Stats row', 'Call to action']);
  });

  it('shows how many times each block rendered, and only the edited block re-renders', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByLabelText('Show re-renders'));
    const counts = () => Array.from(document.querySelectorAll<HTMLElement>('.pv-block')).map((node) => Number(node.dataset['renders']));
    const before = counts();

    await user.type(screen.getByLabelText('Eyebrow'), '!');
    const after = counts();

    expect(after[0]).toBeGreaterThan(before[0] ?? 0);
    expect(after.slice(1)).toEqual(before.slice(1));
  });
});
