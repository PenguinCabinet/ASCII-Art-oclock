import './globals.css';

export const metadata = { title: 'ASCII-oclock' };

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
