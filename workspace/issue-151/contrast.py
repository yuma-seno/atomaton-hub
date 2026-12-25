def L(h):
    h=h.lstrip('#'); h=''.join(c*2 for c in h) if len(h)==3 else h
    c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]
    return .2126*c[0]+.7152*c[1]+.0722*c[2]
def R(a,b):
    a,b=L(a),L(b); return (max(a,b)+.05)/(min(a,b)+.05)
def mix(f,b,a):
    return '#'+''.join('%02x'%round(int(f[i:i+2],16)*a+int(b[i:i+2],16)*(1-a)) for i in (1,3,5))
for n,t in {'light':dict(sf='#ffffff',bg2='#f8f8f6',tx2='#5c5c57',tx='#1c1c1a',nd='#b4410a',old='#a12626',pr='#6b3fc4',prbg='#efe9fb',ac='#1d5fd1'),
 'dark':dict(sf='#1a1c1f',bg2='#202327',tx2='#a2a29c',tx='#ececea',nd='#ff9a5c',old='#ff8f8f',pr='#b99cff',prbg='#2a2140',ac='#7fb0ff')}.items():
    for bg in ('sf','bg2'):
        for fg in ('tx2','tx','nd','old'):
            print(n,fg,'on',bg,round(R(t[fg],t[bg]),2))
        print(n,'pr on prbg',round(R(t['pr'],t['prbg']),2),'| .prb .75 on',bg,round(R(mix(t['pr'],t[bg],.75),mix(t['prbg'],t[bg],.75)),2))
    print(n,'old .55 baseline tx',round(R(mix(t['tx'],t['sf'],.55),t['sf']),2),'tx2',round(R(mix(t['tx2'],t['sf'],.55),t['sf']),2))
