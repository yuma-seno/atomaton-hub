#!/usr/bin/env bash
# Cloudflare への配置。atomaton の deploy.on_merge から呼ばれる。
# 必要な環境変数: CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID（wrangler が読む）,
#   HUB_GITHUB_APP_PRIVATE_KEY（GitHub App の秘密鍵の PEM）,
#   VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY（Web Push の鍵）,
#   HUB_GITHUB_WEBHOOK_SECRET（GitHub App の Webhook secret）
# 任意: HUB_GITHUB_APP_CLIENT_SECRET（未設定なら Worker の secret 設定を飛ばす）
set -euo pipefail
set +x  # 値を含みうるコマンドをトレースに出さない

# 通知や即時の同期を使えない配置は許さない。
for name in VAPID_PUBLIC_KEY VAPID_PRIVATE_KEY HUB_GITHUB_WEBHOOK_SECRET; do
  if [ -z "${!name:-}" ]; then
    echo "::error::$name が未登録です（README「人が用意するもの」参照）"
    exit 1
  fi
done

# 秘密鍵の確認と変換はビルドより前に行う。鍵がないまま配置すると同期が動かない。
if [ -z "${HUB_GITHUB_APP_PRIVATE_KEY:-}" ]; then
  echo "::error::HUB_GITHUB_APP_PRIVATE_KEY が未登録です（README「人が用意するもの」参照）"
  exit 1
fi
# GitHub が発行する鍵は PKCS#1、Worker の WebCrypto が読めるのは PKCS#8。
if ! private_key_pkcs8="$(printf '%s\n' "$HUB_GITHUB_APP_PRIVATE_KEY" | openssl pkcs8 -topk8 -nocrypt)"; then
  echo "::error::HUB_GITHUB_APP_PRIVATE_KEY を PKCS#8 に変換できません。.pem ファイルの中身全体を登録してください"
  exit 1
fi

# D1 は無ければ作り、その ID を wrangler.jsonc に書く（コミットはしない。配置のたびに書く）。
d1_id() {
  npx wrangler d1 list --json | jq -r '.[] | select(.name == "atomaton-hub") | .uuid'
}
database_id="$(d1_id)"
if [ -z "$database_id" ]; then
  # 出力に ID が含まれるので捨てる。
  npx wrangler d1 create atomaton-hub >/dev/null
  database_id="$(d1_id)"
  echo "D1 データベース atomaton-hub を作成しました"
fi
if [ -z "$database_id" ]; then
  echo "::error::D1 データベース atomaton-hub の ID を取得できません"
  exit 1
fi
# wrangler.jsonc はコメントがあり jq で読めないので、行を置き換える。
if ! grep -qF "\"database_id\": \"$database_id\"" wrangler.jsonc; then
  sed -i -E "s/(\"database_id\": *\")[^\"]*/\1$database_id/" wrangler.jsonc
fi

npm run build:web
# 適用するマイグレーションがあると wrangler が ID を出すので伏せる。
npx wrangler d1 migrations apply DB --remote 2>&1 | sed "s/$database_id/***/g"
npx wrangler deploy

# 値は標準入力で渡す。引数やログには出さない。
printf '%s' "$private_key_pkcs8" | npx wrangler secret put HUB_GITHUB_APP_PRIVATE_KEY >/dev/null
echo "Worker secret HUB_GITHUB_APP_PRIVATE_KEY を設定しました"
for name in VAPID_PUBLIC_KEY VAPID_PRIVATE_KEY; do
  printf '%s' "${!name}" | npx wrangler secret put "$name" >/dev/null
  echo "Worker secret $name を設定しました"
done
# GitHub の Secrets は GITHUB_ で始まる名前を使えないので、Worker 側だけ別の名前になる。
printf '%s' "$HUB_GITHUB_WEBHOOK_SECRET" | npx wrangler secret put GITHUB_WEBHOOK_SECRET >/dev/null
echo "Worker secret GITHUB_WEBHOOK_SECRET を設定しました"

if [ -n "${HUB_GITHUB_APP_CLIENT_SECRET:-}" ]; then
  printf '%s' "$HUB_GITHUB_APP_CLIENT_SECRET" | npx wrangler secret put GITHUB_CLIENT_SECRET >/dev/null
  echo "Worker secret GITHUB_CLIENT_SECRET を設定しました"
else
  echo "::warning::HUB_GITHUB_APP_CLIENT_SECRET が未登録のため、Worker の secret GITHUB_CLIENT_SECRET の設定を飛ばしました（README「人が用意するもの」参照）"
fi
