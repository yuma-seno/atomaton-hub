実装は完成して検証済み（npm test 487 件成功、tsc、vite build、wrangler dev + Chrome で 101/pong・CSP 違反なし）。
テストだけの PR を先に出したので退避した。reviewer から implement が返ったら:
  cp -r /tmp/atomaton-workspace/issue-179-impl/files/. .   （main が進んでいたら impl.patch を当て、新規3ファイル src/data/signals.ts src/model/signals.ts worker/signals.ts をコピー）
PR 本文: 'Tests only' の行を消し、update_pr で全体を説明する。Webhook の確認手順（App 設定 Advanced → Recent Deliveries と画面の反映時間。届かなければ反映は30分以上遅れる）を書く。
実接続の確認方法: wrangler dev --persist-to でローカル D1 の access_cache に sha256('ghu_fake') の行を入れ、Chrome から /api/signals に接続。
限界: ローカル workerd では切断後 TCP が約10秒閉じず close が遅れる（本番は未確認）。本番の Webhook 到達も未確認。
