"""Đọc content/gNN.txt -> cấu trúc Python. Dùng chung cho build.py và tts.py"""
import os, re, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A=os.environ.get('AGI_ASSETS',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets'))
def parse(g):
    units=[];passages={};cur=None;gr=None;ps=None
    for ln,line in enumerate(open(f'{ROOT}/content/g{g:02d}.txt',encoding='utf8'),1):
        line=line.rstrip('\n').strip()
        if not line: continue
        where=f'g{g:02d}:{ln}'
        c,rest=line[0],line[2:]
        if c=='@' :
            p=rest.split('|'); assert len(p)==5,(where,p)
            cur=dict(n=int(p[0]),t=p[1],vi=p[2],sc=p[3],em=p[4].split(),ph='',w=[],gr=[],rem=[],q=[]);units.append(cur);gr=None;ps=None
        elif line.startswith('~ '): cur['ph']=rest
        elif line.startswith('% '): gr=dict(t=rest,f=[],note=[],ex=[]);cur['gr'].append(gr)
        elif line.startswith('= '): gr['f'].append(rest)
        elif line.startswith('- '): gr['note'].append(rest)
        elif line.startswith('+ '):
            p=rest.split('|'); assert len(p)==2,(where,p); gr['ex'].append(p)
        elif line.startswith('* '): cur['rem'].append(rest)
        elif line.startswith('? '):
            p=[x.strip() for x in rest.split('|')]; assert len(p) in (5,6),(where,p)
            (ps or cur)['q'].append(dict(s=p[0],o=p[1:-1],e=p[-1],at=where))
        elif line.startswith('& '):
            p=rest.split('|',2); assert len(p)==3,(where,p)
            ps=dict(k=p[0],t=p[1],x=p[2],q=[]);passages[p[0]]=ps
        else:
            p=[x.strip() for x in line.split('|')]; assert len(p)==6,(where,p)
            pos=p[1]; ext=pos.endswith('+')
            cur['w'].append(dict(en=p[0],pos=pos.rstrip('+'),ext=ext,vi=p[2],im=p[3],ex=p[4],exvi=p[5],at=where))
    return units,passages
KEEP={'london','october','september','november','december','vietnamese','japanese','america','australia','singapore','thailand','sunday','monday','january','february','june','july'}
_PA=None
def phon_ex(g,n):
    global _PA
    if _PA is None: _PA={l.split('|')[0]:l.strip().split('|')[1:] for l in open(f'{ROOT}/content/phat-am.txt',encoding='utf8') if l[0].isdigit()}
    return _PA.get(f'{g}.{n}')
def _low(w):
    x=re.sub(r'[‿]',' ',w); x=re.sub(r'\((\w)\)',r'',x) if re.search(r'\w\(\w\)\w',x) else re.sub(r'\s*\(.*?\)','',x)
    if re.search(r'[a-z]',x) and re.search(r'[A-Z]{2}|[a-z][A-Z]|^[A-Z][a-z]',x): x=x.lower()
    elif x.isupper() and len(x)>1: x=x.lower()
    return x.capitalize() if x in KEEP else x
def _sent(t):
    t=re.sub(r"[A-Za-z']+",lambda m:(m[0] if m[0]=='I' or m[0].startswith("I'") else m[0].lower()) if re.search(r'[A-Z]{2}|[a-z][A-Z]',m[0]) or m[0]=='A' else m[0],t).strip()
    t=re.sub(r'\blondon\b','London',t); return t[0].upper()+t[1:]
def phon(s,g=0,n=0):
    """dòng phát âm -> [{l nhãn, w [[hiện, đọc]]}]"""
    out=[]; x=phon_ex(g,n)
    if x: return [dict(l=s.replace(' | ',' '),w=[[y,_sent(y) if ' ' in y else y] for y in x])]
    for part in s.split(' | '):
        a,c,b=part.partition(': '); b=b.strip()
        if not c: a,b=part,''
        toks=[x.strip() for x in b.split(',')]
        ok=lambda x: re.fullmatch(r"[A-Za-z‿' –-]+(?: \(/\w+/\))?|\w+\(\w\)\w+",x) and len(x.split())<=3
        if b and all(ok(x) for x in toks) and not re.search(r'[à-ỹÀ-Ỹđ]',b): out.append(dict(l=a,w=[[x,_low(x)] for x in toks])); continue
        # các từ trong ngoặc
        w=[]
        for m in re.finditer(r'\(([^()]+)\)',part):
            ts=[x.strip() for x in m[1].split(',')]
            if all(re.fullmatch(r"[A-Za-z]+",x) and len(x)>2 for x in ts): w+=[[x,_low(x)] for x in ts]
        if not w:
            for m in re.finditer(r"(?<![\wÀ-ỹ/])((?:[A-Z][A-Za-z',]*)(?: [A-Za-z',]+)*[.?!])",part): 
                if len(m[1].split())>=2 and not re.search(r'[à-ỹ]',m[1]): w.append([m[1],_sent(m[1])])
        out.append(dict(l=part,w=w))
    return out
def emo_code(s): return '-'.join(f'{ord(ch):04x}' for ch in s)
def emo_file(s):
    d=f'{A}/emoji/f3d/package/assets/'
    c=emo_code(s); base='-'.join(x for x in c.split('-') if x!='fe0f')
    for k in (c,base,base+'-fe0f'):
        if os.path.exists(d+k+'.webp'): return d+k+'.webp',base
    # tìm biến thể có fe0f ở giữa
    global _IDX
    try: _IDX
    except NameError:
        _IDX={'-'.join(x for x in f[:-5].split('-') if x!='fe0f'):f for f in os.listdir(d)}
    if base in _IDX: return d+_IDX[base],base
    return None,base
