# Sổ tay dùng chung cho mọi lớp
IRR="""be|was / were|been|thì, là, ở|1
become|became|become|trở thành|2
begin|began|begun|bắt đầu|1
blow|blew|blown|thổi|2
break|broke|broken|làm vỡ|1
bring|brought|brought|mang đến|1
build|built|built|xây dựng|1
burn|burnt / burned|burnt / burned|đốt cháy|2
buy|bought|bought|mua|1
catch|caught|caught|bắt, đón|1
choose|chose|chosen|chọn|1
come|came|come|đến|1
cost|cost|cost|có giá|2
cut|cut|cut|cắt|1
dig|dug|dug|đào|2
do|did|done|làm|1
draw|drew|drawn|vẽ|1
drink|drank|drunk|uống|1
drive|drove|driven|lái xe|1
eat|ate|eaten|ăn|1
fall|fell|fallen|ngã, rơi|1
feed|fed|fed|cho ăn|2
feel|felt|felt|cảm thấy|1
fight|fought|fought|chiến đấu|2
find|found|found|tìm thấy|1
fly|flew|flown|bay|1
forget|forgot|forgotten|quên|1
forgive|forgave|forgiven|tha thứ|2
freeze|froze|frozen|đóng băng|2
get|got|got|được, nhận|1
give|gave|given|cho|1
go|went|gone|đi|1
grow|grew|grown|lớn lên, trồng|1
hang|hung|hung|treo|2
have|had|had|có|1
hear|heard|heard|nghe thấy|1
hide|hid|hidden|giấu, trốn|2
hit|hit|hit|đánh, đâm|2
hold|held|held|cầm, tổ chức|1
hurt|hurt|hurt|làm đau|1
keep|kept|kept|giữ|1
know|knew|known|biết|1
lead|led|led|dẫn dắt|2
learn|learnt / learned|learnt / learned|học|1
leave|left|left|rời đi|1
lend|lent|lent|cho mượn|2
let|let|let|để, cho phép|1
lie|lay|lain|nằm|2
lose|lost|lost|mất, thua|1
make|made|made|làm ra|1
mean|meant|meant|có nghĩa là|2
meet|met|met|gặp|1
pay|paid|paid|trả tiền|1
put|put|put|đặt, để|1
read|read|read|đọc|1
ride|rode|ridden|cưỡi, đạp xe|1
ring|rang|rung|reo, gọi điện|2
rise|rose|risen|mọc, tăng lên|2
run|ran|run|chạy|1
say|said|said|nói|1
see|saw|seen|nhìn thấy|1
sell|sold|sold|bán|1
send|sent|sent|gửi|1
set|set|set|đặt, lặn|2
shake|shook|shaken|rung, lắc|2
shine|shone|shone|chiếu sáng|2
shoot|shot|shot|bắn|2
show|showed|shown|cho xem|1
shut|shut|shut|đóng|2
sing|sang|sung|hát|1
sink|sank|sunk|chìm|2
sit|sat|sat|ngồi|1
sleep|slept|slept|ngủ|1
speak|spoke|spoken|nói|1
spend|spent|spent|tiêu, dành (thời gian)|1
spread|spread|spread|lan ra|2
stand|stood|stood|đứng|1
steal|stole|stolen|lấy trộm|2
swim|swam|swum|bơi|1
take|took|taken|lấy, mất (thời gian)|1
teach|taught|taught|dạy|1
tell|told|told|kể, bảo|1
think|thought|thought|nghĩ|1
throw|threw|thrown|ném|1
understand|understood|understood|hiểu|1
wake|woke|woken|thức dậy|1
wear|wore|worn|mặc|1
weave|wove|woven|dệt|2
win|won|won|thắng|1
write|wrote|written|viết|1"""
TENSES=[
dict(t="Present simple",vi="Hiện tại đơn",g=6,use="Thói quen, sự thật hiển nhiên, lịch trình",f=["(+) S + V / V-s, es","(–) S + don't / doesn't + V","(?) Do / Does + S + V?"],sig="always, usually, often, sometimes, never, every day",ex=[["She goes to school by bike.","Cô ấy đi học bằng xe đạp."],["The Earth goes around the Sun.","Trái Đất quay quanh Mặt Trời."]],tl="habit"),
dict(t="Present continuous",vi="Hiện tại tiếp diễn",g=6,use="Việc đang xảy ra lúc nói, kế hoạch gần đã sắp xếp",f=["(+) S + am / is / are + V-ing","(–) S + am / is / are + not + V-ing","(?) Am / Is / Are + S + V-ing?"],sig="now, at the moment, at present, Look!, Listen!",ex=[["They are playing chess now.","Họ đang chơi cờ."],["I am meeting Lan tomorrow.","Mai mình gặp Lan."]],tl="now"),
dict(t="Past simple",vi="Quá khứ đơn",g=6,use="Việc đã kết thúc tại một thời điểm trong quá khứ",f=["(+) S + V2 / V-ed","(–) S + didn't + V","(?) Did + S + V?"],sig="yesterday, last week, two days ago, in 2020",ex=[["We visited Hue last summer.","Hè trước chúng mình thăm Huế."],["Did you see him yesterday?","Hôm qua bạn có gặp anh ấy không?"]],tl="past"),
dict(t="Past continuous",vi="Quá khứ tiếp diễn",g=8,use="Việc đang diễn ra tại một thời điểm trong quá khứ, hoặc đang diễn ra thì việc khác xen vào",f=["(+) S + was / were + V-ing","(–) S + was / were + not + V-ing","(?) Was / Were + S + V-ing?"],sig="at 8 p.m. last night, while, when",ex=[["I was reading when the phone rang.","Mình đang đọc sách thì điện thoại reo."],["What were you doing at nine?","Lúc chín giờ bạn đang làm gì?"]],tl="pastc"),
dict(t="Present perfect",vi="Hiện tại hoàn thành",g=6,use="Việc bắt đầu trong quá khứ còn tiếp tục, hoặc để lại kết quả ở hiện tại; trải nghiệm",f=["(+) S + have / has + V3 / V-ed","(–) S + haven't / hasn't + V3","(?) Have / Has + S + V3?"],sig="since, for, already, yet, just, ever, never, so far",ex=[["She has lived here since 2015.","Cô ấy sống ở đây từ năm 2015."],["Have you ever eaten durian?","Bạn từng ăn sầu riêng chưa?"]],tl="perf"),
dict(t="Past perfect",vi="Quá khứ hoàn thành",g=10,use="Việc xảy ra trước một việc khác trong quá khứ",f=["(+) S + had + V3 / V-ed","(–) S + hadn't + V3","(?) Had + S + V3?"],sig="before, after, by the time, already",ex=[["The train had left before we arrived.","Tàu đã đi trước khi chúng tôi đến."]],tl="pperf"),
dict(t="Future simple",vi="Tương lai đơn",g=6,use="Quyết định lúc nói, lời hứa, dự đoán",f=["(+) S + will + V","(–) S + won't + V","(?) Will + S + V?"],sig="tomorrow, next week, in 2050, I think",ex=[["I will help you with your homework.","Mình sẽ giúp bạn làm bài tập."],["Will robots teach us in the future?","Tương lai rô-bốt sẽ dạy chúng ta chứ?"]],tl="fut"),
dict(t="Be going to",vi="Tương lai gần",g=8,use="Kế hoạch đã định, dự đoán có dấu hiệu rõ",f=["(+) S + am / is / are + going to + V","(–) S + am / is / are + not + going to + V","(?) Am / Is / Are + S + going to + V?"],sig="tomorrow, next month, Look at …!",ex=[["We are going to visit Sa Pa.","Chúng mình định đi Sa Pa."],["Look at the clouds! It is going to rain.","Nhìn mây kìa! Trời sắp mưa."]],tl="fut"),
]
IPA="""iː|sheep|i dài, môi cười
ɪ|ship|i ngắn, thả lỏng
ʊ|book|u ngắn, tròn môi nhẹ
uː|moon|u dài, chu môi
e|bed|e mở vừa
ə|teacher|ơ nhẹ, không nhấn
ɜː|bird|ơ dài
ɔː|door|o dài, tròn môi
æ|cat|giữa a và e, mở rộng miệng
ʌ|cup|ă ngắn
ɑː|car|a dài, mở sâu
ɒ|dog|o ngắn, mở
ɪə|ear|i trượt sang ơ
eɪ|cake|ê trượt sang i
ʊə|tour|u trượt sang ơ
ɔɪ|boy|o trượt sang i
əʊ|home|ơ trượt sang u
eə|chair|e trượt sang ơ
aɪ|bike|a trượt sang i
aʊ|house|a trượt sang u
p|pen|bật hơi, không rung
b|ball|bật hơi, rung cổ
t|ten|bật hơi đầu lưỡi
d|dog|rung cổ
tʃ|chair|ch bật mạnh
dʒ|jam|ch bật có rung
k|cat|c bật hơi
ɡ|girl|g rung cổ
f|fish|răng chạm môi, không rung
v|van|răng chạm môi, có rung
θ|think|lưỡi giữa răng, không rung
ð|this|lưỡi giữa răng, có rung
s|sun|xì hơi, không rung
z|zoo|xì hơi, có rung
ʃ|shop|tròn môi, xì hơi
ʒ|television|như trên, có rung
m|milk|mím môi
n|nose|lưỡi chạm lợi trên
ŋ|sing|ng cuối từ
h|hat|thở nhẹ
l|leaf|lưỡi chạm lợi trên
r|red|cong lưỡi, không chạm
w|window|tròn môi rồi mở
j|yes|i nhanh"""
# lớp tối thiểu | từ khác biệt | ba từ còn lại | giải thích     [..] = phần gạch chân
PRON="""6|h[ea]d|t[ea]ch, m[ea]t, s[ea]t|head /e/; các từ còn lại /iː/
6|p[u]t|b[u]s, c[u]p, l[u]nch|put /ʊ/; các từ còn lại /ʌ/
6|c[a]ke|c[a]t, h[a]t, b[a]g|cake /eɪ/; các từ còn lại /æ/
6|f[oo]d|b[oo]k, g[oo]d, c[oo]k|food /uː/; các từ còn lại /ʊ/
6|g[e]t|sh[e], w[e], b[e]|get /e/; các từ còn lại /iː/
6|cat[s]|pen[s], dog[s], bag[s]|cats /s/ (sau âm không rung t); còn lại /z/
6|book[s]|chair[s], table[s], room[s]|books /s/; còn lại /z/
6|box[es]|cup[s], map[s], lamp[s]|boxes /ɪz/; còn lại /s/
6|[th]is|[th]ink, [th]ree, [th]in|this /ð/; còn lại /θ/
6|[th]ank|[th]at, [th]ey, [th]ose|thank /θ/; còn lại /ð/
6|h[ou]se|y[ou]ng, c[ou]ntry, c[ou]sin|house /aʊ/; còn lại /ʌ/
6|t[ow]n|sl[ow], sn[ow], wind[ow]|town /aʊ/; còn lại /əʊ/
6|[c]ity|[c]at, [c]ome, [c]ook|city /s/; còn lại /k/
6|m[o]st|h[o]t, b[o]x, st[o]p|most /əʊ/; còn lại /ɒ/
7|play[ed]|watch[ed], help[ed], look[ed]|played /d/; còn lại /t/
7|want[ed]|play[ed], clean[ed], liv[ed]|wanted /ɪd/ (sau âm t); còn lại /d/
7|visit[ed]|stopp[ed], wash[ed], miss[ed]|visited /ɪd/; còn lại /t/
7|[ch]emist|[ch]air, [ch]eap, [ch]icken|chemist /k/; còn lại /tʃ/
7|[s]ure|[s]un, [s]it, [s]ing|sure /ʃ/; còn lại /s/
7|b[ir]d|f[ar]m, st[ar]t, c[ar]d|bird /ɜː/; còn lại /ɑː/
7|h[ear]|b[ear], p[ear], w[ear]|hear /ɪə/; còn lại /eə/
7|en[ou]gh|m[ou]th, s[ou]nd, r[ou]nd|enough /ʌ/; còn lại /aʊ/
7|[g]iraffe|[g]ame, [g]irl, [g]ood|giraffe /dʒ/; còn lại /ɡ/
8|need[ed]|open[ed], call[ed], turn[ed]|needed /ɪd/; còn lại /d/
8|laugh[ed]|follow[ed], enjoy[ed], arriv[ed]|laughed /t/; còn lại /d/
8|wash[es]|like[s], hope[s], write[s]|washes /ɪz/; còn lại /s/
8|ma[ch]ine|[ch]ild, tea[ch], [ch]ange|machine /ʃ/; còn lại /tʃ/
8|[h]our|[h]ouse, [h]and, [h]orse|hour có h câm; còn lại /h/
8|n[a]tion|n[a]tional, h[a]bit, f[a]mily|nation /eɪ/; còn lại /æ/
8|c[o]me|h[o]me, ph[o]ne, h[o]pe|come /ʌ/; còn lại /əʊ/
9|decid[ed]|develop[ed], finish[ed], reduc[ed]|decided /ɪd/; còn lại /t/
9|br[ea]k|h[ea]lth, w[ea]lth, br[ea]d|break /eɪ/; còn lại /e/
9|a[ch]e|a[ch]ieve, [ch]ampion, ex[ch]ange|ache /k/; còn lại /tʃ/
9|c[u]lture|s[u]per, incl[u]de, r[u]de|culture /ʌ/; còn lại /uː/
9|pre[ss]ure|a[ss]ist, pa[ss], cla[ss]|pressure /ʃ/; còn lại /s/
9|m[i]nd|f[i]ll, m[i]lk, th[i]nk|mind /aɪ/; còn lại /ɪ/
10|contribut[ed]|perform[ed], explor[ed], discover[ed]|contributed /ɪd/; còn lại /d/
10|[ch]orus|[ch]oice, [ch]allenge, [ch]ore|chorus /k/; còn lại /tʃ/
10|equ[a]l|equ[a]tion, inv[a]sion, st[a]tion|equal /ə/; còn lại /eɪ/
10|d[e]vice|d[e]sert, r[e]scue, sp[e]cial|device /ɪ/; còn lại /e/
11|h[eigh]t|w[eigh]t, [eigh]t, n[eigh]bour|height /aɪ/; còn lại /eɪ/
11|s[ou]thern|s[ou]th, cl[ou]d, m[ou]ntain|southern /ʌ/; còn lại /aʊ/
11|bus[i]ness|cl[i]mate, l[i]festyle, d[i]alogue|business: i câm; còn lại /aɪ/
11|cloth[es]|dish[es], page[s], price[s]|clothes /z/; còn lại /ɪz/
12|em[ph]asis|she[ph]erd, u[ph]ill, loo[ph]ole|emphasis /f/; còn lại không đọc /f/
12|nak[ed]|walk[ed], book[ed], ask[ed]|naked là tính từ, đọc /ɪd/; còn lại /t/
12|re[s]ign|re[s]ult, pre[s]ident, clo[s]ed|cả nhóm đọc /z/
12|c[ou]gh|r[ou]gh, t[ou]gh, en[ou]gh|cough /ɒ/; còn lại /ʌ/
12|p[o]st|c[o]st, l[o]st, fr[o]st|post /əʊ/; còn lại /ɒ/"""
# bỏ các câu không đủ chắc chắn
PRON='\n'.join(l for l in PRON.split('\n') if 'cả nhóm' not in l and 'emphasis' not in l and 'n[a]tional, h[a]bit' not in l) + "\n8|n[a]ture|n[a]tional, h[a]bit, f[a]mily|nature /eɪ/; còn lại /æ/\n12|al[th]ough|[th]eory, me[th]od, heal[th]|although /ð/; còn lại /θ/"
