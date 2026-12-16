#!/usr/bin/env bash
# Cloudflare への配置。atomaton の deploy.on_merge から呼ばれる。
# 必要な環境変数: CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID（wrangler が読む）
# 任意: HUB_GITHUB_APP_CLIENT_SECRET（未設定なら Worker の secret 設定を飛ばす）
set -euo pipefail
set +x  # 値を含みうるコマンドをトレースに出さない

npm run build
npx wrangler deploy

if [ -n "${HUB_GITHUB_APP_CLIENT_SECRET:-}" ]; then
  # 値は標準入力で渡す。引数やログには出さない。
  printf '%s' "$HUB_GITHUB_APP_CLIENT_SECRET" | npx wrangler secret put GITHUB_CLIENT_SECRET >/dev/null
  echo "Worker secret GITHUB_CLIENT_SECRET を設定しました"
else
  echo "::warning::HUB_GITHUB_APP_CLIENT_SECRET が未登録のため、Worker の secret GITHUB_CLIENT_SECRET の設定を飛ばしました（README「人が用意するもの」参照）"
fi
