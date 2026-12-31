'use client';

import { useEffect, useState } from 'react';
import { clockGlyphs, formatClock } from '../lib/clock.mjs';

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

  const previousGlyphs = clockGlyphs(display.previous);
  return (
    <main>
      <time className="clock" aria-label={display.current} key={`${display.previous}/${display.current}`}>
        {clockGlyphs(display.current).map((glyph, index) => (
          <span className="digit-window" aria-hidden="true" key={index}>
            {previousGlyphs[index] === glyph ? glyph : (
              <span className="digit-roll">
                <span className="outgoing">{previousGlyphs[index]}</span>
                <span>{glyph}</span>
              </span>
            )}
          </span>
        ))}
      </time>
    </main>
  );
}
