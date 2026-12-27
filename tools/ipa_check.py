from ipa import *
miss={}
seen=set()
single=[];phr=[]
for g in range(1,13):
    for u in parse(g)[0]:
        for w in u['w']:
            if w['en'] in seen: continue
            seen.add(w['en'])
            r=ipa(w['en'])
            for m in r[3]: miss[m]=w['at']
            (phr if ' ' in w['en'] else single).append(f"{w['en']} /{r[0]}/ {r[1]}.{r[2]}")
print('MISS',miss)
if len(sys.argv)>1:
    print('\n'.join((single if sys.argv[1]=='s' else phr)))
print(len(single),len(phr))
