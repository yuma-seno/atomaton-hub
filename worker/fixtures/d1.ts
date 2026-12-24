// 本物の D1 を包み、実行した文を数える。prepare の回数では、1 つの文を bind し直して batch に並べる実装を 1 件と数えてしまう。

export function countingD1(real: D1Database) {
  const originals = new WeakMap<D1PreparedStatement, D1PreparedStatement>();
  let executed = 0;

  const wrap = (statement: D1PreparedStatement): D1PreparedStatement => {
    const run =
      (method: "run" | "all" | "first" | "raw") =>
      (...args: unknown[]) => {
        executed++;
        return (statement[method] as (...a: unknown[]) => unknown).apply(statement, args);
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
      batch: (statements: D1PreparedStatement[]) => {
        executed += statements.length;
        return real.batch(statements.map((s) => originals.get(s)!));
      },
    } as unknown as D1Database,
    executed: () => executed,
  };
}
