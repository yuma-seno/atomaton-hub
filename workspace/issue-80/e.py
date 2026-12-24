p='src/ui/Follow.test.tsx'
s=open(p).read()
a=s[s.index('  it.each(["signed-out", "reauth-required"] as const)("stays quiet'):s.index('  it("reports a failed load while signed in"')]
b='''  it.each(["signed-out", "reauth-required"] as const)("stays quiet while %s", async (authState) => {
    fakePushBrowser();
    const worker = fakeWorker({ status: { "GET /api/config": 500 } });
    // /api/config の失敗は、認証状態が変わった後で届ける。
    const respond = fetch;
    let release = () => {};
    const held = new Promise<void>((done) => (release = done));
    vi.stubGlobal("fetch", async (input: string, init?: RequestInit) => {
      const res = await respond(input, init);
      if (input === "/api/config") await held;
      return res;
    });
    let changeAuth: Parameters<AuthPort["subscribe"]>[0] = () => {};
    const port: AuthPort = { ...auth, subscribe: (l) => ((changeAuth = l), l("signed-in"), () => {}) };
    await act(() => void render(<App source={source} auth={port} clock={() => NOW} loadUser={loadUser} />, host));
    await until(() => expect(worker.sent.map((s) => s.path)).toContain("/api/config"));

    await act(() => changeAuth(authState));
    release();
    await settle();
    expect(banners()).not.toContain("notification settings");
  });

'''
open(p,'w').write(s.replace(a,b))
