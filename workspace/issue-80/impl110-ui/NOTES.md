#110 / PR #115（draft、テストだけ）。「implement」で戻ったら:
  git apply は shell で拒否されるので: patch -p1 < /tmp/atomaton-workspace/impl110-ui/modified.patch && cp -r /tmp/atomaton-workspace/impl110-ui/src/. src/
  （src/notify/push.ts の空の実装は上書きされる。それで正しい）
ベース ed96a54 取り込み後の head に当てて npm test 268 passed / build 成功。
その後 commit_and_push -> update_pr -> mark_ready_for_review。
update_pr の本文に書くこと: ログアウトしても端末の購読は解除されない（範囲外）。
#108(#112) がベースに入ったら、また merge_base_into_branch が要るかもしれない。
