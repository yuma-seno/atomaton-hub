import re
def resolve(p, blocks):
    s = open(p).read()
    found = list(re.finditer(r'<<<<<<< HEAD\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n', s, re.S))
    assert len(found) == len(blocks), (p, len(found))
    for m, new in reversed(list(zip(found, blocks))):
        s = s[:m.start()] + new(m.group(1), m.group(2)) + s[m.end():]
    open(p, 'w').write(s)
def only(a, b, old, new):
    assert a.count(old) == 1, old
    return a.replace(old, new)

resolve('src/model/derive.test.ts', [lambda a,b: only(a,b,'isOutdated, nodeUrl','isOutdated, newIssueUrl, nodeUrl')])
resolve('src/ui/App.tsx', [
    lambda a,b: only(a,b,'countByState }','countByState, newIssueUrl }') + 'import { NewIssueDialog } from "./NewIssueDialog";\n',
    lambda a,b: only(a,b,'"status" | null','"status" | "new-issue" | null'),
    lambda a,b: b[b.index('      {overlay === "new-issue"'):],
])
resolve('src/ui/README.md', [lambda a,b: a.split('\n')[0] + '\n' + [l for l in b.split('\n') if l.startswith('- Issue の作成')][0] + '\n' + a.split('\n')[1] + '\n'])
resolve('src/ui/Rows.tsx', [lambda a,b: only(a,b,'nodeUrl, type TreeEntry','newIssueUrl, nodeUrl, type TreeEntry')])
