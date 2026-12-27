"""Sửa cách đọc trước khi thu giọng: từ hai cách đọc (use, live, read…) và tên Việt.
Chạy bằng môi trường có kokoro_onnx: python am.py  ->  tools/am.json {câu: âm}. tts.py và tts_bai.py đọc tệp này."""
import re,json,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
# tên riêng: viết lại theo cách người Anh sẽ đọc gần đúng tiếng Việt
TEN={'Ms':'Miz','Hmong':'Mong','Ai':'Eye','Nhi':'Nee','Mi':'Mee','Vy':'Vee','Duy':'Dooee','Hoa':'Hwah','Khoa':'Kwah','Thu':'Too','Ngoc':'Nock','Tho':'Toe','Nha':'Nyah','Nghe':'Nay','Phuc':'Fook','Quang':'Kwahng','Giang':'Zahng','Thao':'Tao','Chi':'Chee','Mui':'Mooee','Ne':'Nay','Hue':'Hway','Tuan':'Twahn','Nguyen':'Nwin','Le':'Lay','Nga':'Nah','Phuong':'Foo-ong','Thanh':'Tahn','Thi':'Tee','Thuy':'Twee','Thuat':'Twut','Thang':'Tahng','Cuc':'Cook','Que':'Kway','Hau':'How','Lang':'Lahng','Dien':'Dee-en','Bien':'Bee-en','Thoai':'Twai','Xuan':'Swun','Vuong':'Voo-ong','Muong':'Moo-ong','Gia':'Zah','Giap':'Zup','Gio':'Zaw','Khoai':'Kwai','Trieu':'Chew','Dieu':'Zew','Cuong':'Koo-ong','Ngai':'Ngai','Hanh':'Hang','Quy':'Kwee','Nien':'Nee-en','Hien':'Hee-en','Hieu':'Hew','Tien':'Tee-en','Bac':'Buck','Loc':'Lock','Khanh':'Kahn','Tri':'Tree','Su':'Soo','Du':'Zoo','Ngo':'Ngaw','Dai':'Dye','Ao':'Ow'}
TEN.update({'UNDP':'U N D P','UNESCO':'Younesco','Chnam':'Chuh-nam','Thmey':'Tuh-may','Choul':'Chool','Mmm':'Umm','Kimchi':'Kimchee','Ky':'Kee','Vi':'Vee','Huy':'Hwee','Giam':'Zahm','ghe':'gay','ngo':'naw','Ngai':'Nigh','Gioc':'Zock','Ke':'Kay','KHOA':'Kwah','THUY':'Twee','NHUNG':'Nyoong','Disneyland':'Disney land','ecotour':'eeco-tour','ECOTOUR':'eeco-tour','ecotours':'eeco-tours','saola':'sowla','COVID':'Coe-vid','Inuit':'Innoo-it','Mua':'Mooa','Hoan':'Hwahn','Diurna':'Dee-urna'})
for k in('Dai','Ao','Su'): TEN.pop(k,None)
TEN_RE=re.compile(r"\b(?:"+'|'.join(sorted(TEN,key=len,reverse=True))+r")\b")
def ten(t):
    t=re.sub(r'\bMy Son\b','Mee Sonn',t); t=re.sub(r'\bSon Doong\b','Sonn Dawng',t)
    return TEN_RE.sub(lambda m:TEN[m[0]],t)
ADJ_LIVE=(r'(match|shown|cast|perform\w*|see him) $',r'^(-| (game|concert|show|music|stream|broadcast))')
def live(b,w,a,t): return 'lˈaɪv' if t=='Live.' or re.search(ADJ_LIVE[0],b) or re.search(ADJ_LIVE[1],a) else 'lˈɪv'
def lives(b,w,a,t): return 'lˈaɪvz' if re.search(r'\b(our|their|the|daily|of|save|other|many|his|her|your|people\'s|everyday|busy|own|new|better|healthy|human) $',b) else 'lˈɪvz'
def use(b,w,a,t): return 'jˈuːs' if re.search(r"(into|\bin|single[ -]|first|each|full|make|the|of) $|single-$",b,re.I) or re.match(r' of\b',a) else 'jˈuːz'
def close(b,w,a,t): return 'klˈəʊs' if re.search(r'\b(too|stay|so|very|is|are|my) $',b) or re.match(r' (friend|to )',a) else 'klˈəʊz'
def read(b,w,a,t): return 'ɹˈɛd' if re.search(r'(sunbathed and|widely|week I|not) $',b) and 'could not' not in b or re.match(r' (a good review|that giant|an announcement|an article)',a) else 'ɹˈiːd'
Q=[ # từ, mẫu âm, chọn
 ('live',r'lˈ?(?:aɪv|ɪv)(?![zɪ])',live),('lives',r'lˈ?(?:aɪvz|ɪvz)',lives),('use',r'(?:(?<![^\s"“(—-])|(?<=ɡəl))jˈ?uː[sz](?=[\s.,?!;:"”)]|$)',use),('uses',r'jˈ?uː[sz][ᵻɪ]z',lambda *a:'jˈuːzɪz'),
 ('close',r'klˈəʊ[sz](?![dɪ])',close),('read',r'(?<![^\s"“(—-])ɹˈ?(?:iːd|ɛd)(?=[\s.,?!;:"”)]|$)',read)]
SAU=[(r'^record this',r'ɹˈɛkɔːd','ɹɪkˈɔːd'),(r'^estimate\.$',r'ˈɛstɪmət','ˈɛstɪmˌeɪt'),(r'^permit\.$',r'pˈɜːmɪt','pəmˈɪt'),(r'^upload\.$',r'ˈʌpləʊd','ʌplˈəʊd'),(r'^decrease\.$',r'dˈiːkɹiːs','dɪkɹˈiːs'),
 (r'\bprojects\b',r'pɹədʒˈɛkts','pɹˈɒdʒɛkts'),(r'\bexcuse me\b',r'ɛkskjˈuːs','ɪkskjˈuːz')]
def fix(t,ph,loi):
    p0=ph(t); s=ten(t); p=ph(s) if s!=t else p0
    for x,y in (('ˈeɪtʃwˈ','hwˈ'),('ˈɛnwˈɪn','nwˈɪn'),('nˈaɪə','njˈɑː'),('jaʊnˈɛskəʊ','juːnˈɛskəʊ'),('naɪˈuːŋ','njˈʊŋ'),('ɪnnˈuːɪt','ˈɪnjuːɪt'),('sˈəʊlə','sˈaʊlə') if 'saola' in t or 'nesco' in t.lower() or 'nuit' in t or 'NHUNG' in t or 'Nha' in t else ('','') ): p=p.replace(x,y) if x else p
    for w,pat,f in Q:
        O=list(re.finditer(rf'\b{w}\b',t,re.I)); 
        if not O: continue
        M=list(re.finditer(pat,p))
        if len(M)!=len(O): loi.append((w,len(O),len(M),t[:90],p[:110])); continue
        for o,m in reversed(list(zip(O,M))): p=p[:m.start()]+f(t[max(0,o.start()-40):o.start()],o[0],t[o.end():o.end()+30],t)+p[m.end():]
    if re.search(r'\bused to\b',t):
        O=list(re.finditer(r'\bused to\b',t)); M=list(re.finditer(r'jˈuː[sz][dt] t[uːəʊ]+',p))
        if len(M)!=len(O): loi.append(('used to',len(O),len(M),t[:90],p[:110]))
        else:
            for o,m in reversed(list(zip(O,M))):
                if not re.search(r"\b(is|are|be|was|were|been) $",t[:o.start()]): p=p[:m.start()]+'jˈuːst tə'+p[m.end():]
    for w,a,b in SAU:
        if re.search(w,t.replace('Please ',''),re.I): p=re.sub(a,b,p)
    return None if p==p0 else p
if __name__=='__main__':
    from kokoro_onnx.tokenizer import Tokenizer
    from tts import items,extra; from tts_bai import clips
    T=Tokenizer(); ph=lambda x:T.phonemize(x,lang='en-gb'); S=[]
    for g in range(1,13):
        a,b=items(g); S+=[x[1] for x in a+b]+[y[1] for L in clips(g).values() for y in L]
    S+=[x[1] for x in extra()]; out={};loi=[]
    for t in dict.fromkeys(S):
        r=fix(t,ph,loi)
        if r: out[t]=r
    json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'am.json'),'w',encoding='utf8'),ensure_ascii=False,indent=0)
    print('câu',len(dict.fromkeys(S)),'sửa',len(out),'lệch',len(loi)); [print(x) for x in loi]
