set -e
cd /tmp/ui-mock
npx vite build demo --config /tmp/ui-mock/vite.config.ts --outDir /tmp/ui-shot/build --emptyOutDir 2>&1 | grep -v "^ *at " | tail -3
python3 -I - <<'PY'
import re,glob
d='/tmp/ui-shot/build'
h=open(d+'/index.html').read()
js=open(glob.glob(d+'/assets/*.js')[0]).read().replace('</script','<\\/script')
css=open(glob.glob(d+'/assets/*.css')[0]).read()
h=re.sub(r'<script[^>]*></script>','',h); h=re.sub(r'<link[^>]*stylesheet[^>]*>','',h)
h=h.replace('</head>','<style>'+css+'</style></head>').replace('</body>','<script type="module">'+js+'</script></body>')
open('/tmp/ui-shot/index.html','w').write(h)
PY
cd /tmp/ui-fonts && node shot.mjs /tmp/ui-shot /tmp/atomaton-workspace/design/v3 /tmp/ui-mock/jobs.json
