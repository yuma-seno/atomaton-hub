// 本物の D1 を包み、実行した文と読み取り行数を数える。prepare の回数では、1 つの文を bind し直して batch に並べる実装を 1 件と数えてしまう。

export function countingD1(real: D1Database) {
  const originals = new WeakMap<D1PreparedStatement, D1PreparedStatement>();
  let executed = 0;
  let rowsRead = 0;
  // first と raw の結果には meta が無いので、rows_read は run・all・batch の分だけ。
  const count = <T>(result: T) => ((rowsRead += (result as Partial<D1Result>)?.meta?.rows_read ?? 0), result);

  const wrap = (statement: D1PreparedStatement): D1PreparedStatement => {
    const run =
      (method: "run" | "all" | "first" | "raw") =>
      async (...args: unknown[]) => {
        executed++;
        return count(await (statement[method] as (...a: unknown[]) => unknown).apply(statement, args));
      };
    const wrapped = {
      bind: (...values: unknown[]) => wrap(statement.bind(...values)),
      run: run("run"),
      all: run("all"),
      first: run("first"),
      raw: run("raw"),
    } as unknown as D1PreparedStatement;
    originals.set(wrapped, statement);
    return wrapped;
  };

  return {
    // exec などは渡さない。数えずに実行できる経路を作らないため。
    db: {
      prepare: (sql: string) => wrap(real.prepare(sql)),
      batch: async (statements: D1PreparedStatement[]) => {
        executed += statements.length;
        const results = await real.batch(statements.map((s) => originals.get(s)!));
        results.forEach(count);
        return results;
      },
    } as unknown as D1Database,
    executed: () => executed,
    rowsRead: () => rowsRead,
  };
}
