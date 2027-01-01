# ASCII-Art-o'clock
Next.js App Router、React、通常のCSSで作るASCIIアートのデジタル時計です。

## 表示

- ブラウザーのローカル時刻を `YYYY:MM:DD: HH:mm:ss` の形式で表示します。時刻は24時間制、年以外は2桁でゼロ埋めします。
- 白い背景の中央に黒い時計を表示します。時計全体を子要素のない単一の `<pre>` に収め、等幅フォントで表示します。数字は罫線文字による幅4文字・高さ5行の字形で、各コロンは縦に並ぶ2つの `.` で表現します。画像やCSSフレームワークは使いません。
- 右下に小さな「GitHubリポジトリ」リンク（`0.75rem`、セーフエリアの右と下から各 `1rem`）を固定配置します。リンクは時計の `<pre>` の外に置き、`https://github.com/PenguinCabinet/ASCII-Art-oclock` を指します。時計とリンク以外の表示は不要です。

- 時計のフォントは `app/fonts/` の DejaVu Sans Mono サブセットを `next/font/local` で配信します。時計の字形に使う文字を変更するときは、フォントの収録範囲も確認します。
- スマホではセーフエリアを避け、時計の81文字幅を折り返さず収めるように文字サイズを調整します。縦・横画面で時計とリンクが見切れないことを確認します。

## 切り替え

- 1秒ごとに更新し、変わった桁だけが下から上に切り替わります。旧字形と新字形を上から順に並べ、表示する5行を約92msごとに1行ずつ下へずらします。たとえば `5 → 6` の途中では、同じ桁の上側に `5` の下部分、下側に `6` の上部分が同時に見えます。
- アニメーション中は `<pre>` 内のテキストだけを更新します。`prefers-reduced-motion: reduce` が有効なら新しい時刻に即時切り替えます。
- 時刻の整形とフレーム生成は `lib/clock.mjs`、時刻の更新と描画は `app/clock.jsx` に分けます。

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


## 起動・確認・公開

1. `npm ci` で依存関係を入れ、`npm run dev` で起動します。
2. `/?from=2026-12-31T12:34:05&to=2026-12-31T12:34:06` のように `from` と `to` を指定すると、任意の時刻間の切り替えを1回再生します。秒だけの変化と年越しなど複数桁の変化を試し、切り替え前・途中・後のスクリーンショットで、桁の位置や表示が崩れていないことを確認します。
3. `npm run build` でビルドを確認します。GitHub Pagesは `.github/workflows/pages.yml` が `main` へのプッシュ時に静的出力を公開します。ワークフローは `PAGES_BASE_PATH` を設定して `out/` を作ります。公開URLは `https://penguincabinet.github.io/ASCII-Art-oclock/` です。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
