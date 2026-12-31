'use client';

import { useEffect, useState } from 'react';
import { clockRows, formatClock } from '../lib/clock.mjs';

export default function Clock({ preview }) {
  const [frame, setFrame] = useState(null);

  useEffect(() => {
    if (preview) return;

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
  }, [preview]);

  const display = preview ?? frame;
  if (!display) return null;

  const previousRows = clockRows(display.previous);
  return (
    <main>
      <time className="clock" aria-label={display.current} key={`${display.previous}/${display.current}`}>
        {clockRows(display.current).map((row, index) => (
          <span className="row" aria-hidden="true" key={index} style={{ '--row': index }}>
            {previousRows[index] === row ? row : (
              <>
                <span className="previous">{previousRows[index]}</span>
                <span className="next">{row}</span>
              </>
            )}
          </span>
        ))}
      </time>
    </main>
  );
}
