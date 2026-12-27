"""Giọng đọc cho bài học theo sách. python tts_bai.py <phần> <tổng> <lớp…>"""
import sys,os,subprocess,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from tts import path,clean,A,create
from bai import bai
F=['bf_lily','bf_isabella','bf_alice','bf_emma'];M=['bm_fable','bm_daniel','bm_lewis','bm_george']
AF=['bf_emma','bf_isabella','bf_alice','bf_lily'];AM=['bm_george','bm_daniel','bm_lewis','bm_fable']
GIRL='Mai Linh Lan Lucy Mary Emma Anna Mi Trang Phuong Hoa Vy Ann Janet Elena Linda Nga Chi Thu Ha Alice Kate Sarah Lisa Amy Nhi Ngoc Huong Sue Lily Girl Laura Mira Mia Julia Zoe Sophie Student B Lien Yen Thao Quynh Emily Grace Helen Jane Rosa Kim Minji'.split()
BOY='Nam Minh Leo Tom Ben Bill Bobby Peter Tony Phong Duy Mark Nick Mike David John Khang Jack Duong Long Tuan An Quan Alex Boy Binh Hung Jim Son Dat Trung Student Student A Phuc Khoi Ryan Oliver Max Class Viet Tam Hai Hieu Kien Bao Dan Lam Liam Noah Paul Steve Kevin Huy Tu'.split()
WOM='Mum Ms Mrs Grandma Aunt Woman Mother Nurse Waitress Miss Presenter Host Guide Announcer Narrator Speaker Librarian Receptionist Agent Advisor Employer Counsellor Chair C'.split()
MAN='Dad Mr Uncle Grandpa Man Doctor Dr Father Shopkeeper Waiter Teacher Coach Expert Reporter Interviewer Manager Officer Farmer Driver Artisan Robot Scientist Announcer2 Leader Chef Ranger Doctor2 Moderator'.split()
def kind(n):
    w=n.split()[0]
    if n in('Student A','A'): return 'M',1
    if n in('Student B','B'): return 'F',1
    if w in WOM: return 'F',0
    if w in MAN: return 'M',0
    if w in GIRL: return 'F',1
    if w in BOY: return 'M',1
    raise SystemExit('chưa có giọng cho: '+n)
def voices(names,g):
    out={}
    for n in dict.fromkeys(names):
        s,child=kind(n); pool=(F if child else AF) if s=='F' else (M if child else AM)
        if child:
            i=(sum(map(ord,n)))%3; pool=pool[i:3]+pool[:i]+pool[3:]
        v=next((x for x in pool if x not in [o.split('+')[0] for o in out.values()]),pool[0])
        out[n]=v+('+8' if child and g<=5 else '')
    return out
ABB=re.compile(r'\b(a|p)\.m\.$|\b(Mr|Ms|Mrs|Dr|St|No|e\.g|i\.e)\.$')
def sents(p):
    a=re.split(r'(?<=[.!?])\s+|(?<=[.!?]["”’\'])\s+(?=["“A-Z0-9])',p); out=[]
    for x in a:
        if out and (ABB.search(out[-1]) or (x[:1].islower())): out[-1]+=' '+x
        elif x: out.append(x)
    return out
def say(t):
    t=re.sub(r'\s*\((?:[^()]*)\)','',t).replace('–','-').replace(' / ',' or ').replace('…','').replace('é','e')
    t=re.sub(r'\bMs\b','Miz',t); t=re.sub(r'\bMr\b','Mister',t); t=re.sub(r'\bMrs\b','Missis',t)
    t=t.replace('°C',' degrees').replace('%',' per cent').replace('km/h','kilometres an hour')
    return t.strip()
def clips(g):
    """{unit:[(khoá 'mục.dòng', văn bản, giọng, tốc độ)]}"""
    sp=.84 if g<=2 else .88 if g<=5 else .93 if g<=9 else .97
    out={}
    for u,S in bai(g).items():
        L=out[u]=[]
        nar='bf_emma' if (u+g)%2 else 'bm_george'; dv={}
        for i,s in enumerate(S):
            k=s['k']
            if k in 'DEL':
                v=voices([x[0] for x in s['l']],g)
                for j,x in enumerate(s['l']):
                    if k=='L':
                        for m,y in enumerate(sents(x[1])): L.append((f'{i}.{j}.{m}',say(y),v[x[0]],sp))
                    else: L.append((f'{i}.{j}',say(x[1]),v[x[0]],sp))
            elif k=='C':
                for j,x in enumerate(s['l']): L.append((f'{i}.{j}',say(x[0]).rstrip(','),'bf_lily+8' if j%2==0 else 'bm_fable+8',sp-.04))
            elif k in 'RK':
                n=0; vo=nar if k=='R' else ('bm_george' if nar=='bf_emma' else 'bf_emma')
                for x in s['p']:
                    for y in sents(x[0]): L.append((f'{i}.{n}',say(y),vo,sp)); n+=1
            elif k=='S':
                for j,x in enumerate(s['l']): L.append((f'{i}.{j}',say(x[0]),'bf_emma' if j%2 else 'bm_george',sp-.02))
            elif k=='V':
                for j,x in enumerate(s['l']): t=clean(x[0]); L.append((f'{i}.{j}',t+('' if t[-1] in '.?!' else '.'),'bf_emma',sp-.06))
    return out
if __name__=='__main__':
    import numpy as np, onnxruntime as ort
    k,n=int(sys.argv[1]),int(sys.argv[2]); gs=[int(x) for x in sys.argv[3:]]
    T=[];seen=set()
    for g in gs:
        for u,L in clips(g).items():
            for _,t,v,s in L:
                p=path(t,v,s)
                if p not in seen: seen.add(p); T.append((t,v,s,p))
    print('tổng câu',len(T),'chữ',sum(len(x[0].split()) for x in T),flush=True)
    T=[x for x in T[k::n] if not os.path.exists(x[3])]
    if n==99: sys.exit()
    from kokoro_onnx import Kokoro
    so=ort.SessionOptions(); so.intra_op_num_threads=2; so.inter_op_num_threads=1
    K=Kokoro.from_session(ort.InferenceSession(f'{A}/tts/kokoro.onnx',so,providers=['CPUExecutionProvider']),f'{A}/tts/voices.bin')
    for i,(t,v,s,p) in enumerate(T):
        if os.path.exists(p): continue
        vo,_,pi=v.partition('+'); f=1+int(pi or 0)/100
        try: a,sr=create(K,t,vo,s/f if f>1 else s)
        except Exception as e: print('ERR',t[:60],e,flush=True);continue
        big=np.abs(a)>.01; r=np.sqrt(np.mean(a[big]**2)) if big.any() else .1; a=a*min(.13/r,.92/max(1e-3,np.abs(a).max()))
        a=np.concatenate([np.zeros(int(sr*.06),dtype=np.float32),a,np.zeros(int(sr*.18),dtype=np.float32)])
        r=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(int(sr*f)),'-ac','1','-i','-','-ar','24000','-b:a','24k','-write_xing','0','-id3v2_version','0','-f','mp3',p+f'.{k}'],input=a.astype(np.float32).tobytes())
        if r.returncode==0: os.replace(p+f'.{k}',p)
        if i%100==0: print(i,len(T),flush=True)
    print('DONE',flush=True)
