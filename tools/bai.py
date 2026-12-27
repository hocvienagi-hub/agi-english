"""Đọc bài học theo sách: content/bNN.txt -> {unit:[{k,t,vi,l:[…],p:[…],q:[…]}…]}
D hội thoại · C bài vần · R bài đọc · L bài nghe · E tiếng Anh hằng ngày · S nói · W viết · K văn hoá/CLIL · V từ mở rộng · J dự án"""
import re,os,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def bai(g):
    f=f'{R}/content/b{g:02d}.txt'; out={}
    if not os.path.exists(f): return out
    cur=None;sec=None
    for n,l in enumerate(open(f,encoding='utf8'),1):
        l=l.strip()
        if not l or l[0]=='#': continue
        def err(m): raise SystemExit(f'b{g:02d}:{n} {m}: {l[:90]}')
        m=re.match(r'@ ?(\d+)$',l)
        if m:
            u=int(m[1]); 
            if u in out: err('trùng Unit')
            cur=out[u]=[];sec=None; continue
        m=re.match(r'([DCRLESWKJ]) (.+)$',l)
        if m and not re.match(r'[A-Z]: ',l):
            k=m[1]; p=[x.strip() for x in m[2].split('|')]
            sec={'k':k,'t':p[0]}
            if k in 'RKEC': 
                if len(p)!=2: err('cần tiêu đề|nghĩa')
                sec['vi']=p[1]
            if k=='J': sec['l']=p[1:]; len(p)<3 and err('dự án cần ít nhất 2 bước')
            cur.append(sec); continue
        if l.startswith('V '):
            p=[x.strip() for x in l[2:].split('|')]; len(p)==3 or err('V từ|loại|nghĩa')
            v=next((s for s in cur if s['k']=='V'),None)
            if not v: v={'k':'V','l':[]}; cur.append(v)
            v['l'].append(p); continue
        if l.startswith('? '):
            p=[x.strip() for x in l[2:].split('|')]
            if not 4<=len(p)<=6: err('câu hỏi cần 4–6 phần')
            if len(set(p[1:-1]))!=len(p)-2: err('đáp án trùng')
            sec.setdefault('q',[]).append(p); continue
        k=sec['k'] if sec else err('dòng lạc')
        if k in 'DE':
            m=re.match(r"([A-Z][\w .'’]*?): (.+)\|(.+)$",l) or err('Tên: câu|nghĩa')
            sec.setdefault('l',[]).append([m[1],m[2].strip(),m[3].strip()])
        elif k=='L':
            m=re.match(r"([A-Z][\w.'’]*(?: [A-Z]\w*)?): (.+)$",l); '|' in l and err('bài nghe không có nghĩa')
            if m and not m[1].startswith('Step'): sec.setdefault('l',[]).append([m[1],m[2].strip()])
            elif sec.get('l'): sec['l'].append([sec['l'][-1][0],l])   # cùng người nói, đoạn mới
            else: err('Tên: câu')
        elif k=='C':
            p=l.split('|'); len(p)==2 or err('câu|nghĩa'); sec.setdefault('l',[]).append([x.strip() for x in p])
        elif k in 'RK':
            p=l.split('|'); len(p)<3 or err('đoạn|nghĩa'); sec.setdefault('p',[]).append([x.strip() for x in p])
        elif k=='S':
            l.startswith('- ') or err('- câu|nghĩa'); p=l[2:].split('|'); len(p)==2 or err('câu|nghĩa'); sec.setdefault('l',[]).append([x.strip() for x in p])
        elif k=='W':
            if l.startswith('/ '):
                p=l[2:].split('|'); len(p)==2 or err('/ câu|nghĩa'); sec.setdefault('o',[]).append([x.strip() for x in p])
            else: sec.setdefault('p',[]).append([l])
        else: err('không hiểu dòng')
    return out
if __name__=='__main__':
    for g in [int(x) for x in sys.argv[1:]] or range(1,13):
        b=bai(g); 
        if not b: continue
        w=lambda ks,f: sum(len(f(s).split()) for u in b.values() for s in u if s['k'] in ks)
        nq=sum(len(s.get('q',[])) for u in b.values() for s in u)
        dl=[len(' '.join(x[1] for x in s['l']).split()) for u in b.values() for s in u if s['k']=='D']
        rd=[len(' '.join(x[0] for x in s['p']).split()) for u in b.values() for s in u if s['k']=='R']
        ls=[len(' '.join(x[1] for x in s['l']).split()) for u in b.values() for s in u if s['k']=='L']
        print(g,'units',sorted(b),'q',nq,'| thoại',min(dl or[0]),max(dl or[0]),'| đọc',min(rd or[0]),max(rd or[0]),'| nghe',min(ls or[0]),max(ls or[0]),'|',{u:''.join(s['k'] for s in v) for u,v in list(b.items())[:1]})
