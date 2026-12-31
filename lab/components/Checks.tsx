import type { Issue } from '../state/types';

interface ChecksProps {
  issues: Issue[];
  onSelect: (id: string) => void;
}

/** Publish checks. Errors block publishing; warnings are worth a look. */
export function Checks({ issues, onSelect }: ChecksProps) {
  const errors = issues.filter((issue) => issue.severity === 'error');
  const warnings = issues.filter((issue) => issue.severity === 'warning');

  return (
    <section aria-labelledby="checks-title">
      <h2 className="pane__title" id="checks-title">
        Publish checks
      </h2>
      <p className="checks__status" data-ready={errors.length === 0 || undefined}>
        {errors.length === 0 ? 'Ready to publish' : `${errors.length} error${errors.length > 1 ? 's' : ''} to fix before publishing`}
        {warnings.length > 0 ? ` · ${warnings.length} warning${warnings.length > 1 ? 's' : ''}` : ''}
      </p>

      {issues.length > 0 ? (
        <ul className="checks">
          {[...errors, ...warnings].map((issue) => (
            <li key={issue.id} data-severity={issue.severity}>
              {issue.blockId ? (
                <button type="button" onClick={() => onSelect(issue.blockId as string)}>
                  <span className="checks__mark">{issue.severity === 'error' ? 'Error' : 'Warning'}</span>
                  {issue.message}
                </button>
              ) : (
                <p>
                  <span className="checks__mark">{issue.severity === 'error' ? 'Error' : 'Warning'}</span>
                  {issue.message}
                </p>
              )}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
