import { useEffect, useRef } from 'react';
import { projects } from '../data/content.js';
import Case from './Case.jsx';

/**
 * Full case study for a project shown as a card. A native <dialog>, so focus is
 * trapped and Esc closes it. Left and right arrows move between the cards.
 * Image and video lightboxes open above it (a later modal sits on top).
 */
export default function CaseDialog({ projectId, onClose, onSwitch, onOpen }) {
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const cards = projects.filter((project) => !project.featured);
  const index = cards.findIndex((project) => project.id === projectId);
  const project = cards[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
    bodyRef.current?.scrollTo(0, 0);
  }, [project]);

  const step = (by) => onSwitch(cards[(index + by + cards.length) % cards.length].id);

  const onKeyDown = (event) => {
    if (!project || event.target.closest?.('input, textarea, select, iframe')) return;
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  };

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog"
      aria-label={project?.title}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      {project ? (
        <>
          <div className="case-dialog__bar">
            <button type="button" onClick={() => step(-1)} aria-label="Previous project">
              ←
            </button>
            <strong>
              {project.title}
              <span>
                {index + 1} of {cards.length}
              </span>
            </strong>
            <button type="button" onClick={() => step(1)} aria-label="Next project">
              →
            </button>
            <button type="button" className="case-dialog__close" onClick={onClose}>
              Close
            </button>
          </div>
          <div className="case-dialog__body" ref={bodyRef}>
            <Case key={project.id} project={project} onOpen={onOpen} />
          </div>
        </>
      ) : null}
    </dialog>
  );
}
