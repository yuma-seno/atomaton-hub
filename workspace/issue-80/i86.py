def rd(p): return open(p).read()
def wr(p,s): open(p,'w').write(s)
def sub(p,o,n):
    s=rd(p); assert o in s,(p,o); wr(p,s.replace(o,n,1))
def cut(p,a,b,new):
    s=rd(p); i=s.index(a); j=s.index(b); wr(p,s[:i]+new+s[j:])
p='worker/index.ts'
sub(p,'import type { AppConfig } from "../src/model/types";\n','import type { AppConfig } from "../src/model/types";\nimport { sync, type SyncEnv } from "./sync";\n')
sub(p,'export interface Env {\n  GITHUB_CLIENT_ID: string;\n','export interface Env extends SyncEnv {\n')
sub(p,'// このファイルに console 呼び出しを足さないこと','// worker/ に console 呼び出しを足さないこと')
sub(p,'  },\n} satisfies ExportedHandler<Env>;','  },\n\n  async scheduled(_controller: ScheduledController, env: Env): Promise<void> {\n    await sync(env);\n  },\n} satisfies ExportedHandler<Env>;')
sub('wrangler.jsonc','"GITHUB_APP_SLUG": "atomaton-hub"\n  }\n}','''"GITHUB_APP_SLUG": "atomaton-hub"
  },
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "atomaton-hub",
      // `npx wrangler d1 create atomaton-hub` が出す ID に置き換える。
      "database_id": "00000000-0000-0000-0000-000000000000",
      "migrations_dir": "migrations"
    }
  ],
  "triggers": { "crons": ["*/30 * * * *"] }
}''')
# FE: data.json の経路を消す
p='src/model/normalize.ts'
s=rd(p)
s=s[:s.index('// ---------------------------------------------------------------- data.json')]+s[s.index('// --------------------------------------------------------------- index.html'):]
s=s.replace(''' * data.json が "no-version" / "unsupported-version" なら index.html に
 * フォールバックし、どちらも失敗なら「取得失敗」として扱う。''',''' * 失敗は「取得失敗」として扱う。''')
i=s.index('export type NormalizeFailure'); j=s.index('export interface NormalizeContext')
s=s[:i]+'export type NormalizeFailure = "invalid-shape" | "not-dashboard";\n\n'+s[j:]
s=s.replace('const KINDS = ["issue", "pr"] as const;\n','')
wr(p,s)
sub('src/model/types.ts','source: "data.json" | "index.html";','source: "index.html";')
sub('src/ui/fixtures/demo.ts','source: "data.json"','source: "index.html"')
p='src/data/store.ts'
sub(p,'取得（data.json / index.html）','取得（index.html）')
sub(p,'import { parseDataJson, parseIndexHtml, type NormalizeResult }','import { parseIndexHtml }')
sub(p,'const etags = new Map<string, { source: "data.json" | "index.html"; etag: string }>();','const etags = new Map<string, string>();')
