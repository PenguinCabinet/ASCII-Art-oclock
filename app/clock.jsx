'use client';

import { useEffect, useState } from 'react';
import { clockHeight, clockText, formatClock, parsePreview } from '../lib/clock.mjs';

function ClockText({ previous, current }) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (previous === current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOffset(clockHeight);
      return;
    }

    const start = performance.now();
    let request;
    function advance(now) {
      const row = Math.min(clockHeight, Math.floor((now - start) / 92));
      setOffset(Math.max(0, row));
      if (row < clockHeight) request = requestAnimationFrame(advance);
    }

    request = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(request);
  }, [previous, current]);

  return <pre className="clock" aria-label={current}>{clockText(previous, current, offset)}</pre>;
}

export default function Clock() {
  const [frame, setFrame] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preview = parsePreview(params.get('from'), params.get('to'));
    if (preview) {
      setFrame(preview);
      return;
    }

    let timer;
    function tick() {
      const now = Date.now();
      const current = formatClock(new Date(now));
      setFrame((last) => {
        if (last?.current === current) return last;
        return { previous: last?.current ?? current, current };
      });
      timer = setTimeout(tick, 1000 - (now % 1000));
    }

    tick();
    return () => clearTimeout(timer);
  }, []);

  if (!frame) return null;

  return (
    <main>
      <ClockText
        key={`${frame.previous}/${frame.current}`}
        previous={frame.previous}
        current={frame.current}
      />
    </main>
  );
}
