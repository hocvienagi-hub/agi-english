"""Thu giọng Kokoro cho từng câu -> wav/mp3 trong bộ nhớ đệm. python tts.py <phần> <tổng>"""
import sys,os,hashlib,subprocess
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from parse import *
CACHE=f'{A}/tts/cache'; os.makedirs(CACHE,exist_ok=True)
SPOKEN={'mr':'Mister','ms':'Miz','tv':'T V','it':'I T','pe':'P E','cv':'C V','ufo':'U F O','diy':'D I Y','live':'liv'}
def clean(t):
    if '→' in t: t=t.split('→')[-1]
    if ' = ' in t: t=t.split(' = ')[0]
    t=t.replace(' / ',' or ').replace('é','e')
    t=re.sub(r'\s*\(.*?\)','',t).replace('…','').strip()
    return t
def items(g):
    """-> [(khoá, văn bản, giọng, tốc độ)]"""
    sp=.86 if g<=2 else .9 if g<=5 else .95
    out=[]
    U,P=parse(g)
    for u in U:
        for i,w in enumerate(u['w']):
            t=w['en']; t=SPOKEN.get(t.lower(),t) if t in('Mr','Ms','TV','IT','PE','CV','UFO','DIY') else clean(t)
            if t=='live' and w['pos'][0] in 'ar': t='Live'
            out.append((f'w{u["n"]}.{i}',t+('.' if t[-1] not in '.?!' else ''),'bf_emma',sp-.04))
            v='bf_emma' if i%2==0 else 'bm_george'
            out.append((f'x{u["n"]}.{i}',clean(w['ex']),v,sp))
        for a,x in enumerate(phon(u['ph'],g,u['n'])):
            for b,(_,t) in enumerate(x['w']): out.append((f'h{u["n"]}.{a}.{b}',t+('' if t[-1] in '.?!' else '.'),'bm_george' if a%2 else 'bf_emma',sp-.06))
        for a,gr in enumerate(u['gr']):
            for b,e in enumerate(gr['ex']): out.append((f'g{u["n"]}.{a}.{b}',clean(e[0]),'bm_george' if b%2 else 'bf_emma',sp))
    return out,[(f'p.{k}',p['x'],'bf_emma' if k[0]=='g' else 'bm_george',sp) for k,p in P.items()]
def extra():
    ns={};exec(open(f'{ROOT}/content/extra.py',encoding='utf8').read(),ns)
    out=[]
    for i,l in enumerate(ns['IRR'].split('\n')):
        a,b,c=l.split('|')[:3]; f=lambda x:x.split(' / ')[0]
        t=f'{a}, {f(b)}, {f(c)}.'
        if a=='read': t='reed, red, red.'
        if a=='be': t='be, was, were, been.'
        out.append((f'v{i}',t,'bf_emma',.82))
    for i,l in enumerate(ns['IPA'].split('\n')): out.append((f'i{i}',l.split('|')[1]+'.','bm_george',.86))
    for i,t in enumerate(ns['TENSES']):
        for j,e in enumerate(t['ex']): out.append((f't{i}.{j}',e[0],'bf_emma',.95))
    return out
import json
try: AM=json.load(open(f'{ROOT}/tools/am.json',encoding='utf8')) # cách đọc đã sửa, xem am.py
except FileNotFoundError: AM={}
def path(t,v,s): return f"{CACHE}/{hashlib.md5((f'{t}|{v}|{s:.2f}'+('|'+AM[t] if t in AM else '')).encode()).hexdigest()}.mp3"
def create(K,t,v,s): return K.create(AM[t],voice=v,speed=s,lang='en-gb',is_phonemes=True) if t in AM else K.create(t,voice=v,speed=s,lang='en-gb')
if __name__=='__main__':
    import numpy as np, onnxruntime as ort
    k,n=int(sys.argv[1]),int(sys.argv[2])
    from kokoro_onnx import Kokoro
    so=ort.SessionOptions(); so.intra_op_num_threads=2; so.inter_op_num_threads=1
    K=Kokoro.from_session(ort.InferenceSession(f'{A}/tts/kokoro.onnx',so,providers=['CPUExecutionProvider']),f'{A}/tts/voices.bin')
    todo=[]
    for pas in (0,1):
        for g in range(1,13): todo+=items(g)[pas]
    todo+=extra()
    seen=set();L=[]
    for key,t,v,s in todo:
        p=path(t,v,s)
        if p in seen: continue
        seen.add(p);L.append((t,v,s,p))
    L=L[k::n]
    for i,(t,v,s,p) in enumerate(L):
        if os.path.exists(p): continue
        try: a,sr=create(K,t,v,s)
        except Exception as e: print('ERR',t[:60],e,flush=True);continue
        r=np.sqrt(np.mean(a[np.abs(a)>.01]**2)) if (np.abs(a)>.01).any() else .1; a=a*min(.13/r,.92/max(1e-3,np.abs(a).max()))
        a=np.concatenate([np.zeros(int(sr*.05),dtype=np.float32),a,np.zeros(int(sr*.12),dtype=np.float32)])
        r=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-ar','24000','-b:a','32k','-write_xing','0','-id3v2_version','0','-f','mp3',p+'.tmp'],input=a.astype(np.float32).tobytes())
        if r.returncode==0: os.replace(p+'.tmp',p)
        if i%50==0: print(i,len(L),flush=True)
    print('DONE',flush=True)
