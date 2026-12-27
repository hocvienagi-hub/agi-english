"""Phiên âm kiểu Anh–Anh theo cách ghi trong sách giáo khoa."""
from parse import *
RAW={}
for l in open(f'{A}/ipa/en_UK.txt',encoding='utf8'):
    w,p=l.rstrip('\n').split('\t')[:2]
    RAW.setdefault(w.lower(),p.split(',')[0].strip().strip('/'))
VOW=['eɪ','aɪ','ɔɪ','əʊ','aʊ','ɪə','eə','ʊə','iː','uː','ɑː','ɔː','ɜː','æ','e','ɪ','ɒ','ʊ','ʌ','ə','i','u']
CON=['tʃ','dʒ']+list('pbtdkɡfvθðszʃʒhmnŋlrjw')
ONS2={a+b for a in 'pbtdkɡfθ' for b in 'rlwj'}|{'s'+c for c in 'ptkmnlwf'}|{c+'j' for c in 'pbtdkfvmnhls'}|{'ʃr'}
ONS3={'spr','spl','str','skr','skw','spj','stj','skj'}
def toks(p):
    out=[];i=0
    while i<len(p):
        for L in (2,1):
            s=p[i:i+L]
            if s in VOW or s in CON or s in 'ˈˌ':
                out.append(s);i+=L;break
        else: i+=1
    return out
def norm(p):
    p=p.replace('ɹ','r').replace('ɛə','eə').replace('ɛː','eə').replace('ɛ','e').replace('g','ɡ').replace('ɫ','l').replace('a‍','a').replace('ʔ','t')
    p=p.replace('oʊ','əʊ').replace('ɐ','ʌ').replace('ɚ','ə').replace('ɝ','ɜː').replace('ɾ','t').replace('ᵻ','ɪ').replace('ɔːr','ɔːr').replace('ː ː','ː')
    p=re.sub(r'a(?![ɪʊ])','æ',p)
    return p
def syl(p,final_schwa=True):
    """dấu trọng âm đặt trước nguyên âm -> chuyển về đầu âm tiết"""
    t=toks(norm(p)); syls=[];ons=[]
    res=[]  # list of [stress, onset, vowel, coda]
    st=''
    seq=[]
    for x in t:
        if x in 'ˈˌ': st=x
        elif x in VOW: seq.append((st,x));st=''
        else: seq.append(('C',x)) if not st else seq.append(('C',x))
    # gom phụ âm giữa các nguyên âm
    vs=[i for i,(a,b) in enumerate(seq) if a!='C']
    if not vs: return ''.join(b for a,b in seq),0,0
    out=[];prev=-1;codas=[]
    for k,i in enumerate(vs):
        cl=[b for a,b in seq[prev+1:i]]
        if k==0: on=cl
        else:
            pv=seq[vs[k-1]][1]; j=len(cl)
            on=[];cd=cl
            for take in (3,2,1):
                if len(cl)>=take:
                    o=''.join(cl[-take:])
                    if (take==3 and o in ONS3) or (take==2 and o in ONS2) or (take==1 and o!='ŋ'):
                        on=cl[-take:];cd=cl[:-take];break
            stressed_next=seq[i][0]!=''
            short=pv in('æ','e','ɪ','ɒ','ʊ','ʌ')
            if not cd and on and short and not stressed_next and seq[vs[k-1]][0]=='ˈ':
                pass
            out[-1][3]=cd
        out.append([seq[i][0],on,seq[i][1],[]]);prev=i
    out[-1][3]=[b for a,b in seq[prev+1:]]
    n=len(out);
    s=[i for i,o in enumerate(out) if o[0]=='ˈ']
    stress=(s[0]+1) if s else (1 if n==1 else 0)
    txt=''
    for i,o in enumerate(out):
        txt+=(o[0] if n>1 else '')+''.join(o[1])+o[2]+''.join(o[3])
    return fix(txt),n,stress
def fix(t):
    t=re.sub(r'(?<=[ˈˌ])([^ˈˌaeiouəɪɛæɒʊʌɔɑɜ]*)iə',r'\1ɪə',t)
    if 'ˈ' in t:
        h,r=t.split('ˈ',1); r=r.replace('ˌ',''); h0=h
        # âm ʌ không nhấn -> ə
        m=re.match(r'([^aeiouəɪɛæɒʊʌɔɑɜ]*(?:eɪ|aɪ|ɔɪ|əʊ|aʊ|ɪə|eə|ʊə|iː|uː|ɑː|ɔː|ɜː|[aeiouəɪɛæɒʊʌɔɑɜ]))(.*)',r)
        a,b=m[1],m[2]; keep=b.startswith(('nʌ',)) 
        b=b.replace('ʌ','ə').replace('uːə','uə')
        b=re.sub(r'ɪə',lambda k:'iə',b); b=re.sub(r'ɪti$','əti',b); b=re.sub(r'juː(?=[bdfɡklmnprstvz])','ju',b)
        h='ʌn' if h=='ʌn' else re.sub(r'ʌ(?!n$)','ə',h)
        h=re.sub(r'^e(?=(ks|k|ɡ|m|n)$)','ɪ',h)
        t=h+'ˈ'+a+b
    n=len(re.findall(r'eɪ|aɪ|ɔɪ|əʊ|aʊ|ɪə|eə|ʊə|iː|uː|ɑː|ɔː|ɜː|[aeiouəɪɛæɒʊʌɔɑɜ]',t))
    if n>1:
        t=re.sub(r'(?<=[pbtdkɡszvf])əl(?=z?$|z?[^aeiouəɪɛæɒʊʌɔɑɜ])','l',t)
        t=re.sub(r'(?<=[ʃʒ])ən','n',t); t=re.sub(r'(?<=[aeiouəɪɛæɒʊʌɔɑɜː][tdszv])ən(?=[z]?$)','n',t)
    elif 'ˈ' in t: t=t.replace('ˈ','')
    return t
MAN={}
for l in open(f'{ROOT}/tools/ipa_manual.txt',encoding='utf8'):
    l=l.strip()
    if l and not l.startswith('#'):
        a,b=l.split('\t') if '\t' in l else l.split('=',1); MAN[a.strip().lower()]=b.strip()
WEAK={'a':'ə','an':'ən','the':'ðə','of':'əv','to':'tə','and':'ən','for':'fə','from':'frəm','at':'ət','in':'ɪn','on':'ɒn','with':'wɪð','your':'jɔː','my':'maɪ','up':'ʌp','out':'aʊt','as':'əz','or':'ɔː','into':'ˈɪntə','some':'sʌm'}
def count(p):
    t=toks(p); v=0;st=0
    seq=[x for x in t if x in VOW or x in 'ˈˌ']
    cur=''
    for x in seq:
        if x in 'ˈˌ': cur=x
        else:
            v+=1
            if cur=='ˈ' and not st: st=v
            cur=''
    return v,(st or (1 if v==1 else 0))
def word(w):
    k=w.lower().strip(".,!?…")
    if k in MAN: p=MAN[k]; return (p,)+count(p)
    if k in RAW: return syl(RAW[k])
    if k.endswith("'s") and k[:-2] in RAW|MAN if isinstance(MAN,dict) else False:
        b=word(k[:-2]); last=toks(b[0])[-1]
        add='s' if last in('p','t','k','f','θ') else ('ɪz' if last in('s','z','ʃ','ʒ','tʃ','dʒ') else 'z')
        return (b[0]+add,b[1]+(add=='ɪz'),b[2])
    return None
def ipa(en):
    """-> (ipa, số âm tiết, vị trí trọng âm, thiếu[])"""
    k=en.lower().strip()
    if k in MAN: p=MAN[k]; return (p,)+count(p)+([],)
    parts=re.sub(r'[.,!?…()]',' ',k).split()
    if len(parts)==1 and k in RAW: return syl(RAW[k])+([],)
    out=[];miss=[]
    for i,x in enumerate(parts):
        if len(parts)>1 and x in WEAK and not (i==len(parts)-1 and x not in('to','of','the','a','an')): out.append(WEAK[x]);continue
        sub=x.split('-') if x not in RAW and x not in MAN else [x]
        for y in sub:
            r=word(y)
            if r: 
                p=r[0]
                if len(parts)>1 and r[1]==1 : p='ˈ'+p if False else p
                out.append(p)
            else: miss.append(y); out.append('?')
    p=' '.join(out); 
    return (p,)+((count(p)) if len(parts)==1 else (0,0))+(miss,)
