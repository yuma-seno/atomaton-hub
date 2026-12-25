p='src/ui/App.test.tsx'
s=open(p).read()
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(a,s.count(a))
    s=s.replace(a,b)
import re
i=s.index('async function mount(')
j=s.index('const key = ',i)
head=s[:i]; body=s[i:j]
# drop the comment about the old default
lines=head.rstrip('\n').split('\n')
while lines and lines[-1].lstrip().startswith(('//','/*','*')): lines.pop()
body=body.replace(", all = true) {",") {").replace("""  if (all) await act(() => void host.querySelector<HTMLElement>('[aria-label="Status"] button')?.click());\n""","")
s='\n'.join(lines)+'\n'+body+s[j:]
sub('await mount(demo(), auth(), () => {}, false);','await mount(demo());')
sub('await mount(source({}), auth(), (u) => opened.push(u), false);','await mount(source({}), auth(), (u) => opened.push(u));')
sub('for (const repo of cardNames()) {\n      const link = head(repo!)!','for (const repo of ["acme/api-gateway-service", "acme/widgets", "acme/legacy"]) {\n      const link = head(repo)!')
sub('expect(host.querySelector(".side, .cards")).toBeNull();','expect(nav()).toBeNull();\n    expect(host.querySelector(".card")).toBeNull();',2)
sub('expect(row("acme/widgets#pr20")!.querySelector(".t ~ .prt")).not.toBeNull();','''const pr = row("acme/widgets#pr20")!;
    const order = pr.querySelector(".t")!.compareDocumentPosition(pr.querySelector(".prt")!);
    expect(order).toBe(Node.DOCUMENT_POSITION_FOLLOWING);''')
open(p,'w').write(s)
