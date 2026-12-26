# pwa

ホーム画面への追加と、通知の受け口。

- `register.ts` — `registerServiceWorker()`。非対応の環境では何もしない
- `favicon.ts` — `followTheme()`。ファビコンを OS のテーマに合わせる
- `../../public/sw.js` — オフラインの殻、push の表示、通知クリック。ビルドを通らずそのまま配られるので import を使わない
- `../../public/manifest.webmanifest`

push のペイロードは `{title, body, url, tag}` の JSON。通知を押すと `url` を新しいタブで開く。
