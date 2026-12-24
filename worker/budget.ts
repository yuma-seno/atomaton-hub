// Worker の 1 回の実行で使う外部要求の予算。GitHub への要求、Push の送信、D1 の文を同じ数え方で引く。
// Cloudflare 無料プランは subrequest が 50 まで。D1 は batch が 1 件だが、文を 1 つずつ数えて厳しい側に置く。

export const MAX_SUBREQUESTS = 49;

export class BudgetExhausted extends Error {
  constructor() {
    super("request budget exhausted");
  }
}

export class Budget {
  used = 0;

  constructor(private readonly max = MAX_SUBREQUESTS, private readonly parent?: Budget) {}

  get left(): number {
    return Math.min(this.max - this.used, this.parent?.left ?? Infinity);
  }

  has(count: number): boolean {
    return count <= this.left;
  }

  take(count = 1): void {
    if (!this.has(count)) throw new BudgetExhausted();
    this.used += count;
    this.parent?.take(count);
  }

  /** この予算の内側で、最大 max まで使える予算。使った分は外側からも引く。 */
  sub(max: number): Budget {
    return new Budget(max, this);
  }
}

/** 文を実行するたびに予算から引く D1。足りなければ実行せずに BudgetExhausted を投げる。 */
export function metered(real: D1Database, budget: Budget): D1Database {
  const originals = new WeakMap<D1PreparedStatement, D1PreparedStatement>();
  const wrap = (statement: D1PreparedStatement): D1PreparedStatement => {
    const wrapped = {
      bind: (...values: unknown[]) => wrap(statement.bind(...values)),
      run: async () => (budget.take(), statement.run()),
      all: async () => (budget.take(), statement.all()),
    } as unknown as D1PreparedStatement;
    originals.set(wrapped, statement);
    return wrapped;
  };
  return {
    prepare: (sql: string) => wrap(real.prepare(sql)),
    batch: async (statements: D1PreparedStatement[]) => {
      budget.take(statements.length);
      return real.batch(statements.map((s) => originals.get(s)!));
    },
  } as unknown as D1Database;
}
