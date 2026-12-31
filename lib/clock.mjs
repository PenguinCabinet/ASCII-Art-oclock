const glyphs = {
  0: ['┏━━┓', '┃┏┓┃', '┃┃┃┃', '┃┗┛┃', '┗━━┛'],
  1: [' ┏┓ ', '┏┛┃ ', '┗┓┃ ', ' ┃┃ ', ' ┗┛ '],
  2: ['┏━━┓', '┗━┓┃', '┏━┛┃', '┃┏━┛', '┗━━┛'],
  3: ['┏━━┓', '┗━┓┃', ' ━┫┃', '┏━┛┃', '┗━━┛'],
  4: ['┏┓┏┓', '┃┃┃┃', '┃┗┛┃', '┗━┓┃', '  ┗┛'],
  5: ['┏━━┓', '┣━━┛', '┗━━┓', '┏━┛┃', '┗━━┛'],
  6: ['┏━━┓', '┣━━┛', '┃┏━┓', '┃┗┛┃', '┗━━┛'],
  7: ['┏━━┓', '┗━┓┃', ' ┏┛┃', ' ┃┏┛', ' ┗┛ '],
  8: ['┏━━┓', '┃┗┛┃', '┣━━┫', '┃┗┛┃', '┗━━┛'],
  9: ['┏━━┓', '┃┏┓┃', '┗━┓┃', '┏━┛┃', '┗━━┛'],
  ':': [' ', '.', ' ', '.', ' '],
  ' ': [' ', ' ', ' ', ' ', ' '],
};

export function formatClock(date) {
  const two = (number) => String(number).padStart(2, '0');
  return `${String(date.getFullYear()).padStart(4, '0')}:${two(date.getMonth() + 1)}:${two(date.getDate())}: ${two(date.getHours())}:${two(date.getMinutes())}:${two(date.getSeconds())}`;
}

export const clockHeight = glyphs[0].length;

export function clockText(previous, current, offset) {
  const columns = Array.from(current, (character, index) => {
    const oldCharacter = previous[index];
    if (oldCharacter === character) return glyphs[character];
    return [...glyphs[oldCharacter], ...glyphs[character]].slice(offset, offset + clockHeight);
  });

  return Array.from({ length: clockHeight }, (_, row) =>
    columns.map((column) => column[row]).join(' '),
  ).join('\n');
}

export function parsePreview(from, to) {
  if (typeof from !== 'string' || typeof to !== 'string') return null;
  const previous = new Date(from);
  const current = new Date(to);
  if (!Number.isFinite(+previous) || !Number.isFinite(+current)) return null;
  if ([previous, current].some((date) => date.getFullYear() < 0 || date.getFullYear() > 9999)) return null;
  return { previous: formatClock(previous), current: formatClock(current) };
}
