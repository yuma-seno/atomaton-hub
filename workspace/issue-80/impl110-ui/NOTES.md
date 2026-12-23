#110: テストだけを先に draft PR へ出した。「implement」で戻ったら:
  cd <repo> && git apply /tmp/atomaton-workspace/impl110-ui/modified.patch && cp -r /tmp/atomaton-workspace/impl110-ui/src/. src/
この状態で npm test 256 passed / npm run build 成功（2026-12-23、head 7cebed4 ベース）。
その後 commit_and_push -> update_pr -> mark_ready_for_review。
update_pr の本文に書くこと: ログアウトしても端末の購読は解除されない（範囲外）。
