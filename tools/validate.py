from parse import *
import collections
bad=0
def err(*a):
    global bad; bad+=1; print(*a)
miss=collections.Counter();mw=collections.defaultdict(list)
for g in range(1,13):
    U,P=parse(g)
    assert [u['n'] for u in U]==list(range(1,len(U)+1)),g
    if g>=3 and set(P)!={'gk1','ck1','gk2','ck2'}: err(g,'passages',list(P))
    for u in U:
        for e in u['em']:
            if not emo_file(e)[0]: miss[e]+=1; mw[e].append(f'g{g}u{u["n"]} cover')
        seen={}
        for w in u['w']:
            if w['im'].startswith('flag:'):
                if not os.path.exists(f"{A}/emoji/flags/package/flags/4x3/{w['im'][5:]}.svg"): err(w['at'],'flag',w['im'])
            elif w['im'][:4] in ('num:','cal:'): pass
            elif not emo_file(w['im'])[0]: miss[w['im']]+=1; mw[w['im']].append(w['at']+' '+w['en'])
            if w['en'].lower() in seen: err(w['at'],'dup word',w['en'])
            seen[w['en'].lower()]=1
            if w['pos'] not in 'n v a r p ph x'.split(): err(w['at'],'pos',w['pos'])
            if not re.search(r'[.!?"…]$',w['ex']): err(w['at'],'ex end',w['ex'])
            stem=re.sub(r'(e|y)$','',w['en'].lower().split()[0]); 
            if g>=3 and w['pos'] in('n','a','r') and w['en'].lower() not in w['ex'].lower() and stem not in w['ex'].lower(): err(w['at'],'not in ex:',w['en'],'|',w['ex'])
        if not u['gr'] : err(g,u['n'],'no grammar')
        if not u['rem']: err(g,u['n'],'no rem')
        if not u['ph']: err(g,u['n'],'no ph')
        for gg in u['gr']:
            if not gg['ex']: err(g,u['n'],'no ex',gg['t'])
        ims=[w['im'] for w in u['w']]
        d=[k for k,v in collections.Counter(ims).items() if v>1]
        if d and g<=5: err(f'g{g}u{u["n"]}','dup img',d)
    for q in [q for u in U for q in u['q']]+[q for p in P.values() for q in p['q']]:
        lo=[o.lower() for o in q['o']]
        if len(set(lo))!=len(lo): err(q['at'],'dup opt',q['o'])
        if len(q['e'])<2: err(q['at'],'expl',q)
print('missing emoji',len(miss))
for k,v in mw.items(): print(k,emo_code(k),v)
print('bad',bad)
