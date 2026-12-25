# #151 の引き継ぎ
- テストだけの PR を先に出した。実装は impl-151.patch（`patch -p1 < impl-151.patch`）。適用後 428 件通過・build 成功を確認済み。
- コントラスト比は contrast.py。画像は公開済み（branch business-docs, images/151/{pc,sp}-{light,dark}.png）。merge 後の request_close_issue の summary に貼って Issue に載せる。
- PR 本文に書くこと: faded 親は件数に含める／畳んだカードは絞り込み中 0 items／比: light tx2 6.72(hover 6.32), dark 6.66(6.15)。faded needs 行は地の色を外す。.row.faded .prb は opacity 1（.75 だと light 3.42）。修正前は本文 2.47（tx2）。
