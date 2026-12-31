# ASCII-Art-o'clock
このプロジェクトはASCIIアートを使った。デジタル時計です。

表示フォーマットは下記のとおりです。
```
西暦年数:月:日: 時:分:秒
```

画像ではなく、必ずテキストを使用してください。このテキスト以外の表示は必要ありません。それ以外は表示しないでください。CSSフレームワークの使用は不要です。Next.jsを使用して。

.を２つ組み合わせて、表現すること

時刻が1秒から2秒に変移する際、テキストを変更し、数字が上から下に置き換わるアニメーションをすること

そのため、様々なパターンを用意すること。

## 例
```
　　　　　　　　　　　　┃┗━┓
　　　　　　　　　　　　┗━┓┃
┏━━┓┏━━┓┏━━┓┏━┛┃
┗━┓┃┃┏┓┃┗━┓┃┗━━┛
┏━┛┃┃┃┃┃┏━┛┃┏━━┓
┃┏━┛┃┃┃┃┃┏━┛┃┏━┛
┃┗━┓┃┗┛┃┃┗━┓┃┗━┓
┗━━┛┗━━┛┗━━┛┃┏┓┃
```
引用: https://x.com/hajimehoshi/status/2137788652088647699?Yg=dmZmdhQoZqmLoWfi4ts&s=20

(これは年度のみで、そのまま使えない)


## テスト方法
必ずスクリーンショットを崩れていないか撮影し確認すること。

ロジックと表示を分離し、任意の時刻から時刻への変移を表示できるようにし、崩れず正しく描写できているか確認して。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
