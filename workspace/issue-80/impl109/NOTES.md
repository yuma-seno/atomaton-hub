#109: テストだけを先に draft PR にした。「implement」が返ったら webpush.ts を worker/ へ置き、
wrangler.jsonc の vars に VAPID_SUBJECT と TODO コメントを足す（この中の wrangler.jsonc 参照。ただし base が進んでいたら差分だけ写す）。
実装込みで npm test / npm run build は通過を確認済み。
