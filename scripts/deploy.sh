#!/usr/bin/env bash
# Cloudflare への配置。atomaton の deploy.on_merge から呼ばれる。
# 必要な環境変数: CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID（wrangler が読む）,
#   HUB_GITHUB_APP_PRIVATE_KEY（GitHub App の秘密鍵の PEM）
# 任意: HUB_GITHUB_APP_CLIENT_SECRET（未設定なら Worker の secret 設定を飛ばす）
set -euo pipefail
set +x  # 値を含みうるコマンドをトレースに出さない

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

npm run build
npx wrangler d1 migrations apply DB --remote
npx wrangler deploy

# 値は標準入力で渡す。引数やログには出さない。
printf '%s' "$private_key_pkcs8" | npx wrangler secret put HUB_GITHUB_APP_PRIVATE_KEY >/dev/null
echo "Worker secret HUB_GITHUB_APP_PRIVATE_KEY を設定しました"

if [ -n "${HUB_GITHUB_APP_CLIENT_SECRET:-}" ]; then
  printf '%s' "$HUB_GITHUB_APP_CLIENT_SECRET" | npx wrangler secret put GITHUB_CLIENT_SECRET >/dev/null
  echo "Worker secret GITHUB_CLIENT_SECRET を設定しました"
else
  echo "::warning::HUB_GITHUB_APP_CLIENT_SECRET が未登録のため、Worker の secret GITHUB_CLIENT_SECRET の設定を飛ばしました（README「人が用意するもの」参照）"
fi
