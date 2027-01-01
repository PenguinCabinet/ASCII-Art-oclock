import localFont from 'next/font/local';
import './globals.css';

const clockFont = localFont({
  src: './fonts/DejaVuSansMono-clock.woff',
  variable: '--clock-font',
  display: 'block',
  adjustFontFallback: false,
});

export const metadata = { title: 'ASCII-oclock' };
export const viewport = { viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className={clockFont.variable}>
      <body>{children}</body>
    </html>
  );
}
