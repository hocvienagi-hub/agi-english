"""content/*.txt -> data/*.js, img/, audio/.   python tools/build.py [--audio]"""
import json,shutil,sys,hashlib
from ipa import *
from tts import items,path,extra
from tts_bai import clips,sents,kind
from bai import bai
VER={}
def img(s):
    if s.startswith('flag:'):
        c=s[5:]; shutil.copyfile(f'{A}/emoji/flags/package/flags/4x3/{c}.svg',f'{ROOT}/img/f/{c}.svg'); return 'f:'+c
    if s.startswith('num:'): return 'n:'+s[4:]
    if s.startswith('cal:'): return 'c:'+s[4:]
    f,b=emo_file(s); d=f'{ROOT}/img/e/{b}.webp'
    if not os.path.exists(d): shutil.copyfile(f,d)
    return b
EXTRA_IMG='⭐ 🌟 🏆 🥇 🔥 🎯 📚 🎁 🎧 🧩 🚀 💎 👑 🦉 🎓 📝 ⏰ 💡 🎈 🐯 🐼 🦊 🐰 🐸 🦁 🐨 🐙 🦄 🐵 🐶 🐱 🐧 🗺️ 📖 ✏️ 🔤 🎮 🃏 ⚡ 📄 🔎 💪 🌈 🎉 📌 🧠 🏅 🎵 🌏 ✅ 🔔 🎤'.split()
for e in EXTRA_IMG: img(e)
# hình dùng trong mã giao diện
for f in os.listdir(f'{ROOT}/js'):
    for c in re.findall(r"'((?:1f[0-9a-f]{3}|2[0-9a-f]{3}))'",open(f'{ROOT}/js/{f}',encoding='utf8').read()):
        if not os.path.exists(f'{ROOT}/img/e/{c}.webp'): assert emo_file(chr(int(c,16)))[0],(f,c); img(chr(int(c,16)))
def js(name,obj): 
    open(f'{ROOT}/data/{name}.js','w',encoding='utf8').write(f'(window.AGI=window.AGI||{{}}).{name}='+json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('"},{"','"},\n{"').replace('],[','],\n[')+';\n')
AUD='--audio' in sys.argv
def pack(keys,lookup,out):
    """ghép mp3 -> 1 file, trả {khoá:[offset,len]}"""
    off={};buf=bytearray();miss=0
    for k in keys:
        t,v,s=lookup[k]; p=path(t,v,s)
        if not os.path.exists(p): miss+=1; continue
        b=open(p,'rb').read(); off[k]=[len(buf),len(b)]; buf+=b
    if buf:
        VER[out]=hashlib.md5(buf).hexdigest()[:6]; MB[out]=len(buf)
        if AUD: open(f'{ROOT}/audio/{out}.mp3','wb').write(buf)
    return off,miss
MB={}
def opt(o):
    """đáp án là hình: 'e:mã'"""
    if re.fullmatch(r'[^\w\s.,!?%°$€£:;/()"“”\'’+–—-]+',o):
        assert emo_file(o)[0],o; return 'e:'+img(o)
    if o.startswith(('num:','cal:','flag:')): return 'e:'+img(o)
    return o
def pron_(t):
    try: return ipa(t)[0]
    except Exception: return ''
def lesson(g):
    global tm
    out={};C=clips(g)
    for u,S in bai(g).items():
        lk={k:(t,v,s) for k,t,v,s in C[u]}; off,m=pack(list(lk),lk,f'b{g:02d}-u{u:02d}'); tm+=m; o=lambda *k: off.get('.'.join(map(str,k)),0)
        R=[]
        for i,s in enumerate(S):
            k=s['k']; x={'k':k}
            if 't' in s: x['t']=s['t']
            if 'vi' in s: x['vi']=s['vi']
            if k in 'DECSV':
                x['l']=[y+([pron_(y[0])] if k=='V' else []) for y in s.get('l',[])]; x['a']=[o(i,j) for j in range(len(x['l']))]
            elif k=='L': x['l']=[[y[0],sents(y[1])] for y in s['l']]; x['a']=[[o(i,j,n) for n in range(len(y[1]))] for j,y in enumerate(x['l'])]
            elif k in 'RK':
                x['p']=[[sents(y[0])]+y[1:] for y in s['p']]; x['a']=[o(i,n) for n in range(sum(len(y[0]) for y in x['p']))]
            elif k=='W': x['p']=[y[0] for y in s['p']]; x['o']=s.get('o',[])
            elif k=='J': x['l']=s['l']
            if 'q' in s: x['q']=[[q[0],[opt(z) for z in q[1:-1]],q[-1]] for q in s['q']]
            R.append(x)
        sp={}
        for s in S:
            if s['k'] in 'DE':
                for y in s['l']:
                    a,c=kind(y[0]); sp[y[0]]={('F',1):'g',('M',1):'b',('F',0):'w',('M',0):'m'}[a,c]
        out[u]=dict(sp=sp,v=VER.get(f'b{g:02d}-u{u:02d}',''),s=R)
    js(f'b{g}',dict(g=g,u=out))
idx=[];tm=0;meta=[]
for g in range(1,13):
    U,P=parse(g); a,b=items(g); lk={k:(t,v,s) for k,t,v,s in a+b}
    us=[]
    for u in U:
        n=u['n']; ws=[]
        for w in u['w']:
            p,ns,st,_=ipa(w['en'])
            if w['en']=='live' and w['pos'][0] in 'ar': p='laɪv'
            if ' ' in w['en'] or '-' in w['en'] or p.count('ˈ')!=1: st=0
            ws.append([w['en'],w['pos'],int(w['ext']),w['vi'],img(w['im']),w['ex'],w['exvi'],p,ns,st])
        ks=[k for k in lk if re.match(rf'[wxgh]{n}\.',k)]
        off,m=pack(ks,lk,f'g{g:02d}-u{n:02d}'); tm+=m
        au=dict(w=[off.get(f'w{n}.{i}',0) for i in range(len(ws))],x=[off.get(f'x{n}.{i}',0) for i in range(len(ws))],g=[[off.get(f'g{n}.{i}.{j}',0) for j in range(len(q['ex']))] for i,q in enumerate(u['gr'])],h=[[off.get(f'h{n}.{i}.{j}',0) for j in range(len(x['w']))] for i,x in enumerate(phon(u['ph'],g,n))])
        us.append(dict(n=n,t=u['t'],vi=u['vi'],sc=u['sc'],em=[img(e) for e in u['em']],ph=[[x['l'],[y[0] for y in x['w']]] for x in phon(u['ph'],g,n)],w=ws,gr=u['gr'],rem=u['rem'],q=[[q['s'],q['o'],q['e']] for q in u['q']],au=dict(au,v=VER.get(f'g{g:02d}-u{n:02d}',''))))
    ps={}
    for k,p in P.items():
        off,m=pack([f'p.{k}'],lk,f'g{g:02d}-{k}'); tm+=m
        ps[k]=dict(t=p['t'],x=p['x'],q=[[q['s'],q['o'],q['e']] for q in p['q']],au=f'audio/g{g:02}-{k}.mp3?v='+VER[f'g{g:02d}-{k}'] if off else 0)
    js(f'g{g}',dict(g=g,units=us,pass_=ps)); lesson(g)
    meta.append([round(sum(v for k,v in MB.items() if k[1:3]==f'{g:02d}' and k[0] in 'gb')/1048576),[''.join(x['k'] for x in S) for _,S in sorted(bai(g).items())]])
    idx.append([[u['n'],u['t'],u['vi'],u['sc'],[img(e) for e in u['em']],len(u['w'])] for u in U])
js('index',idx)
ns={};exec(open(f'{ROOT}/content/extra.py',encoding='utf8').read(),ns)
lk={k:(t,v,s) for k,t,v,s in extra()}
off,m=pack(list(lk),lk,'so-tay'); tm+=m
js('extra',dict(irr=[l.split('|') for l in ns['IRR'].split('\n')],tenses=ns['TENSES'],ipa=[l.split('|') for l in ns['IPA'].split('\n')],pron=[l.split('|') for l in ns['PRON'].split('\n')],au=off,v=VER['so-tay']))
open(f'{ROOT}/data/index.js','a',encoding='utf8').write('AGI.meta='+json.dumps(meta,separators=(',',':'))+';\n')
print('thiếu tiếng',tm,'| ảnh',len(os.listdir(ROOT+'/img/e')),'| data',sum(os.path.getsize(f'{ROOT}/data/{f}') for f in os.listdir(ROOT+'/data'))//1024,'KB','| audio',sum(os.path.getsize(f'{ROOT}/audio/{f}') for f in os.listdir(ROOT+'/audio'))//1024,'KB')
