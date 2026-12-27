"""content/*.txt -> data/*.js, img/, audio/.   python tools/build.py [--audio]"""
import json,shutil,sys
from ipa import *
from tts import items,path,extra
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
    if AUD and buf: open(f'{ROOT}/audio/{out}.mp3','wb').write(buf)
    return off,miss
idx=[];tm=0
for g in range(1,13):
    U,P=parse(g); a,b=items(g); lk={k:(t,v,s) for k,t,v,s in a+b}
    us=[]
    for u in U:
        n=u['n']; ws=[]
        for w in u['w']:
            p,ns,st,_=ipa(w['en'])
            if ' ' in w['en'] or '-' in w['en'] or p.count('ˈ')!=1: st=0
            ws.append([w['en'],w['pos'],int(w['ext']),w['vi'],img(w['im']),w['ex'],w['exvi'],p,ns,st])
        ks=[k for k in lk if re.match(rf'[wxg]{n}\.',k)]
        off,m=pack(ks,lk,f'g{g:02d}-u{n:02d}'); tm+=m
        au=dict(w=[off.get(f'w{n}.{i}',0) for i in range(len(ws))],x=[off.get(f'x{n}.{i}',0) for i in range(len(ws))],g=[[off.get(f'g{n}.{i}.{j}',0) for j in range(len(q['ex']))] for i,q in enumerate(u['gr'])])
        us.append(dict(n=n,t=u['t'],vi=u['vi'],sc=u['sc'],em=[img(e) for e in u['em']],ph=u['ph'],w=ws,gr=u['gr'],rem=u['rem'],q=[[q['s'],q['o'],q['e']] for q in u['q']],au=au))
    ps={}
    for k,p in P.items():
        off,m=pack([f'p.{k}'],lk,f'g{g:02d}-{k}'); tm+=m
        ps[k]=dict(t=p['t'],x=p['x'],q=[[q['s'],q['o'],q['e']] for q in p['q']],au=f'audio/g{g:02}-{k}.mp3' if off else 0)
    js(f'g{g}',dict(g=g,units=us,pass_=ps))
    idx.append([[u['n'],u['t'],u['vi'],u['sc'],[img(e) for e in u['em']],len(u['w'])] for u in U])
js('index',idx)
ns={};exec(open(f'{ROOT}/content/extra.py',encoding='utf8').read(),ns)
lk={k:(t,v,s) for k,t,v,s in extra()}
off,m=pack(list(lk),lk,'so-tay'); tm+=m
js('extra',dict(irr=[l.split('|') for l in ns['IRR'].split('\n')],tenses=ns['TENSES'],ipa=[l.split('|') for l in ns['IPA'].split('\n')],pron=[l.split('|') for l in ns['PRON'].split('\n')],au=off))
print('thiếu tiếng',tm,'| ảnh',len(os.listdir(ROOT+'/img/e')),'| data',sum(os.path.getsize(f'{ROOT}/data/{f}') for f in os.listdir(ROOT+'/data'))//1024,'KB','| audio',sum(os.path.getsize(f'{ROOT}/audio/{f}') for f in os.listdir(ROOT+'/audio'))//1024,'KB')
