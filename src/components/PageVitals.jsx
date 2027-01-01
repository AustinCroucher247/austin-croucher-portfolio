import { useEffect, useState } from 'react';

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

/**
 * This page, measured in your browser right now: the real numbers from the
 * Performance APIs, not a screenshot of a Lighthouse score. Shows nothing in
 * browsers that lack them.
 */
export default function PageVitals() {
  const [vitals, setVitals] = useState({ lcp: null, cls: 0, bytes: null, requests: null });

  useEffect(() => {
    if (!('PerformanceObserver' in window)) return undefined;
    let lcp = null;
    let cls = 0;
    const observers = [];
    const update = () => setVitals((previous) => ({ ...previous, lcp, cls }));

    const watch = (type, handle) => {
      try {
        const observer = new PerformanceObserver((list) => {
          list.getEntries().forEach(handle);
          update();
        });
        observer.observe({ type, buffered: true });
        observers.push(observer);
      } catch (e) {
        /* This browser does not report that metric. */
      }
    };

    watch('largest-contentful-paint', (entry) => {
      lcp = entry.startTime;
    });
    watch('layout-shift', (entry) => {
      if (!entry.hadRecentInput) cls += entry.value;
    });

    // Weight of everything fetched so far. Cached files report 0 bytes, so note the page may be lighter on a repeat visit.
    const measure = () => {
      const resources = performance.getEntriesByType('resource');
      const navigation = performance.getEntriesByType('navigation')[0];
      const bytes = resources.reduce((sum, entry) => sum + (entry.transferSize || 0), navigation?.transferSize || 0);
      setVitals((previous) => ({ ...previous, bytes, requests: resources.length + 1 }));
    };
    measure();
    const timer = setInterval(measure, 4000);

    return () => {
      observers.forEach((observer) => observer.disconnect());
      clearInterval(timer);
    };
  }, []);

  if (vitals.lcp === null && vitals.bytes === null) return null;

  const lcpOk = vitals.lcp !== null && vitals.lcp <= 2500;
  const clsOk = vitals.cls <= 0.1;

  return (
    <section className="vitals" aria-label="This page, measured live in your browser">
      <p className="vitals__title">This page, measured in your browser</p>
      <dl>
        <div data-ok={vitals.lcp === null ? undefined : lcpOk}>
          <dt>Largest paint</dt>
          <dd>{vitals.lcp === null ? '…' : `${(vitals.lcp / 1000).toFixed(2)}s`}</dd>
        </div>
        <div data-ok={clsOk}>
          <dt>Layout shift</dt>
          <dd>{vitals.cls.toFixed(3)}</dd>
        </div>
        <div>
          <dt>Transferred</dt>
          <dd>{vitals.bytes ? kb(vitals.bytes) : 'cached'}</dd>
        </div>
        <div>
          <dt>Requests</dt>
          <dd>{vitals.requests ?? '…'}</dd>
        </div>
      </dl>
    </section>
  );
}
