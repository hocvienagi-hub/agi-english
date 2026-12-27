"""Gom hình thành gói theo lớp: img/p/ui.js (dùng chung) và img/p/g1..g12.js"""
import json,re,os,base64
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.makedirs(f'{R}/img/p',exist_ok=True)
RX=re.compile(r'''["']((?:1f[0-9a-f]{3}|2[0-9a-f]{3})(?:-[0-9a-f]+)*|f:[a-z]{2})["']''')
def rd(p): return open(f'{R}/{p}',encoding='utf8').read()
def uri(c):
    if c.startswith('f:'): return 'data:image/svg+xml;base64,'+base64.b64encode(open(f'{R}/img/f/{c[2:]}.svg','rb').read()).decode()
    return base64.b64encode(open(f'{R}/img/e/{c}.webp','rb').read()).decode()
ui={c for f in os.listdir(f'{R}/js') for c in RX.findall(rd('js/'+f)) if c.startswith('f:') or os.path.exists(f'{R}/img/e/{c}.webp')}
EX=re.compile(r'"e:([0-9a-f-]+|f:[a-z]{2})"')
use={g:(set(RX.findall(rd(f'data/g{g}.js')))|set(EX.findall(rd(f'data/b{g}.js'))))-ui for g in range(1,13)}
mp={}
for g,s in use.items():
    for c in s: mp[c]=mp.get(c,0)|1<<g
def dump(name,s,head=''): open(f'{R}/img/p/{name}.js','w').write(head+'AGI.pk('+json.dumps({c:uri(c) for c in sorted(s)},separators=(',',':')).replace('","','",\n"')+');\n')
import hashlib
for g,s in use.items(): dump(f'g{g}',s)
pv={g:hashlib.md5(open(f'{R}/img/p/g{g}.js','rb').read()).hexdigest()[:6] for g in use}
dump('ui',ui,'AGI.EP='+json.dumps(mp,separators=(',',':'))+';\nAGI.PV='+json.dumps(pv,separators=(',',':'))+';\n')
print({f:os.path.getsize(f'{R}/img/p/{f}')//1024 for f in sorted(os.listdir(f'{R}/img/p'))})
