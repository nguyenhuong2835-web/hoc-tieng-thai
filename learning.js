// Sabai Thai — original beginner curriculum extension. Existing storage stays compatible.
db.wordBookmarks ??= {};
db.reviewWords ??= {};
db.commDone ??= [];
db.activity ??= {};
db.commCursor ??= {};
// Bring earlier spelling progress into the new flashcard system without changing old results.
if(!db.reviewImported){
  for(const [id,round] of Object.entries(db.drills||{})){
    const t=topics[id.startsWith('links')?linkTopic:Number(id)];
    if(!t||!round)continue;
    for(const idx of [...(round.learned||[]),...(round.miss||[])]){
      const w=t.words[idx];if(!w)continue;
      const k=w.word+' · '+w.vi;
      db.reviewWords[k]??={th:w.word,vi:w.vi,level:0,due:Date.now()};
    }
  }
  db.reviewImported=true;save();
}
if(!db.missCountsImported){for(const [id,round] of Object.entries(db.drills||{})){const t=topics[id.startsWith('links')?linkTopic:Number(id)];if(!t||!round)continue;for(const idx of round.miss||[]){const w=t.words[idx];if(!w)continue;const r=db.reviewWords[w.word+' · '+w.vi]??={th:w.word,vi:w.vi,level:0,due:Date.now()};r.misses=Math.max(1,r.misses||0);}}db.missCountsImported=true;save()}
const calendarDay=()=>new Date().toLocaleDateString('sv-SE');
function activity(){let k=calendarDay();db.activity[k]=(db.activity[k]||0)+1;save()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function jsarg(s){return esc(JSON.stringify(s))}
function wordKey(th,vi){return th+' · '+vi}
function savedWordButton(th,vi){let k=wordKey(th,vi),on=!!db.wordBookmarks[k];return '<button class="word-save '+(on?'on':'')+'" aria-label="'+(on?'Bỏ lưu từ':'Lưu từ')+'" aria-pressed="'+on+'" onclick="bookmarkWord('+jsarg(th)+','+jsarg(vi)+',this)">'+icon(3,on)+' <span>'+(on?'Đã lưu':'Lưu')+'</span></button>'}
function bookmarkWord(th,vi,btn){let k=wordKey(th,vi);if(db.wordBookmarks[k])delete db.wordBookmarks[k];else {db.wordBookmarks[k]={th,vi};if(!db.reviewWords[k])db.reviewWords[k]={th,vi,level:0,due:Date.now()}}save();if(mode===3||mode===8)render();else {let on=!!db.wordBookmarks[k];btn.outerHTML=savedWordButton(th,vi);updateBubble();tell(on?'Đã lưu từ để ôn lại.':'Đã bỏ lưu từ.')} }
function updateBubble(){let bubble=$('#savedBubble'),count=saved().length+Object.keys(db.wordBookmarks).length; bubble.innerHTML=icon(3,mode===3)+(count?'<span aria-hidden="true">'+count+'</span>':'');bubble.setAttribute('aria-pressed',String(mode===3));bubble.title='Từ đã lưu ('+count+')'}
function recordStudyWord(th,vi,correct){let k=wordKey(th,vi),r=db.reviewWords[k]??={th,vi,level:0,due:Date.now()};r.attempts=(r.attempts||0)+1;if(!correct){r.misses=(r.misses||0)+1;r.level=0;r.due=Date.now()}else if(r.due<=Date.now()){r.level=Math.max(1,r.level);r.due=Date.now()+86400000}activity()}
function dueWords(){return Object.values(db.reviewWords).filter(w=>w.due<=Date.now()).sort((a,b)=>(b.misses||0)-(a.misses||0)||a.due-b.due)}
function difficultWords(){return Object.values(db.reviewWords).filter(w=>(w.misses||0)>0).sort((a,b)=>(b.misses||0)-(a.misses||0)||a.due-b.due)}
function updateReviewRating(w,ok){let k=wordKey(w.th,w.vi),r=db.reviewWords[k]??={th:w.th,vi:w.vi,level:0,due:0};r.attempts=(r.attempts||0)+1;if(!ok)r.misses=(r.misses||0)+1;r.level=ok?Math.min(5,(r.level||0)+1):0;r.due=Date.now()+(ok?[0,1,3,7,14,30][r.level]*86400000:600000);activity()}

const units=[
{title:'Trật tự câu cơ bản',rule:'Chủ ngữ + động từ + tân ngữ',note:'Tiếng Thái thường đặt chủ ngữ trước động từ, tân ngữ sau động từ. Trong hội thoại có thể lược chủ ngữ khi đã rõ.',pairs:[['ฉัน กิน ข้าว','Tôi ăn cơm'],['เขา ดื่ม น้ำ','Anh ấy uống nước'],['เรา เรียน ภาษาไทย','Chúng tôi học tiếng Thái']],q:'Trong câu ฉันกินข้าว, กิน có nghĩa là gì?',a:['ăn','tôi','cơm'],ex:'กิน là động từ ăn; ฉัน là tôi và ข้าว là cơm.'},
{title:'Chào hỏi và xưng hô',rule:'Câu nói + ค่ะ / คะ / ครับ',note:'Nữ thường dùng ค่ะ khi khẳng định, คะ khi hỏi; nam thường dùng ครับ. Trợ từ phụ thuộc vào người nói. คุณ có thể dùng để gọi người đối diện lịch sự.',pairs:[['สวัสดี ค่ะ','Xin chào ạ (nữ)'],['ขอบคุณ ครับ','Cảm ơn ạ (nam)'],['คุณ สบายดี ไหม คะ','Bạn khỏe không ạ? (nữ)']],q:'Từ lịch sự thường dùng cuối câu hỏi của nữ là gì?',a:['คะ','ค่ะ','ครับ'],ex:'คะ dùng cho câu hỏi; ค่ะ dùng cho câu khẳng định hoặc đáp lại.'},
{title:'Câu phủ định',rule:'Chủ ngữ + ไม่ + động từ',note:'Đặt ไม่ (không) ngay trước động từ hoặc tính từ. Để nói không có, dùng ไม่มี; không phải, dùng ไม่ใช่.',pairs:[['ฉัน ไม่ กิน เนื้อ','Tôi không ăn thịt'],['เขา ไม่ ไป โรงเรียน','Anh ấy không đi học'],['เรา ไม่ ชอบ กาแฟ','Chúng tôi không thích cà phê']],q:'Chọn từ phủ định đặt trước động từ.',a:['ไม่','ไหม','มาก'],ex:'ไม่ đứng trước động từ hoặc tính từ.'},
{title:'Câu hỏi có / không',rule:'Câu khẳng định + ไหม',note:'Thêm ไหม cuối câu để hỏi có hay không. Có thể trả lời bằng động từ trong câu hoặc ไม่ + động từ.',pairs:[['คุณ ชอบ ชา ไหม','Bạn thích trà không?'],['คุณ หิว ไหม','Bạn đói không?'],['เขา ไป ไหม','Anh ấy có đi không?']],q:'Đặt ไหม ở đâu trong câu hỏi thông thường?',a:['Cuối câu','Trước chủ ngữ','Trước động từ'],ex:'ไหม là trợ từ hỏi có/không, thường ở cuối câu.'},
{title:'Hỏi ai, gì, ở đâu',rule:'ใคร · อะไร · ที่ไหน',note:'Từ hỏi thường ở vị trí của thông tin cần tìm: ใคร (ai), อะไร (gì), ที่ไหน (ở đâu).',pairs:[['คุณ ชื่อ อะไร','Bạn tên gì?'],['ห้องน้ำ อยู่ ที่ไหน','Nhà vệ sinh ở đâu?'],['ใคร มา','Ai đến?']],q:'Muốn hỏi địa điểm, chọn từ nào?',a:['ที่ไหน','ใคร','อะไร'],ex:'ที่ไหน dùng hỏi nơi chốn.'},
{title:'Tính từ và mức độ',rule:'Danh từ + tính từ · Tính từ + มาก',note:'Tính từ thường đứng sau danh từ khi miêu tả. มาก đứng sau tính từ hoặc động từ để nhấn mạnh mức độ.',pairs:[['บ้าน ใหญ่','Nhà to'],['อาหาร อร่อย มาก','Đồ ăn rất ngon'],['น้ำ เย็น','Nước lạnh']],q:'Cụm nào nghĩa là “rất ngon”?',a:['อร่อยมาก','มากอร่อย','ไม่อร่อย'],ex:'มาก đứng sau อร่อย để chỉ mức độ rất ngon.'},
{title:'Số lượng và loại từ',rule:'Danh từ + số + loại từ',note:'Khi đếm danh từ, tiếng Thái thường dùng loại từ sau số: คน cho người, เล่ม cho sách, แก้ว cho ly đồ uống.',pairs:[['นักเรียน สาม คน','Ba học sinh'],['หนังสือ สอง เล่ม','Hai quyển sách'],['น้ำ สอง แก้ว','Hai ly nước']],q:'Loại từ để đếm sách là gì?',a:['เล่ม','คน','แก้ว'],ex:'หนังสือสองเล่ม = hai quyển sách.'},
{title:'Thời gian và hành động',rule:'กำลัง + động từ · จะ + động từ',note:'กำลัง biểu thị đang làm, จะ thường biểu thị sẽ làm hoặc dự định; rồi có thể diễn đạt bằng แล้ว. Động từ không chia theo thì.',pairs:[['ฉัน กำลัง อ่าน หนังสือ','Tôi đang đọc sách'],['เรา จะ ไป ตลาด','Chúng tôi sẽ đi chợ'],['เขา กิน ข้าว แล้ว','Anh ấy ăn cơm rồi']],q:'Từ nào thể hiện hành động đang diễn ra?',a:['กำลัง','จะ','แล้ว'],ex:'กำลัง đứng trước động từ chỉ hành động đang diễn ra.'},
{title:'Muốn, có thể, cần',rule:'อยาก / ต้อง + động từ · động từ + ได้',note:'อยาก đứng trước hành động muốn làm; ต้อง chỉ sự cần thiết. ได้ đứng sau động từ trong nhiều câu nói về khả năng.',pairs:[['ฉัน อยาก กิน ข้าว','Tôi muốn ăn cơm'],['คุณ ต้อง ไป','Bạn phải đi'],['ฉัน พูด ภาษาไทย ได้','Tôi có thể nói tiếng Thái']],q:'อยาก đi trước động từ diễn tả điều gì?',a:['Mong muốn','Phủ định','Đang diễn ra'],ex:'อยากกิน = muốn ăn.'},
{title:'Nối ý trong câu',rule:'และ · แต่ · เพราะ',note:'Dùng และ để bổ sung, แต่ để tương phản, เพราะ để nêu nguyên nhân. Tham khảo thêm 48 từ nối trong phần Ghép vần.',pairs:[['ฉัน ชอบ ชา แต่ ไม่ ชอบ กาแฟ','Tôi thích trà nhưng không thích cà phê'],['ฉัน ซื้อ ข้าว และ ไข่','Tôi mua gạo và trứng'],['ฉัน อยู่ บ้าน เพราะ ฝนตก','Tôi ở nhà vì trời mưa']],q:'Từ nào dùng để nêu nguyên nhân?',a:['เพราะ','แต่','และ'],ex:'เพราะ có nghĩa là bởi vì.'}
];
const dialogs=[
{title:'Làm quen',place:'Chào hỏi',lines:[['A','สวัสดีค่ะ','Xin chào ạ.'],['B','สวัสดีครับ คุณชื่ออะไรครับ','Xin chào. Bạn tên gì ạ?'],['A','ฉันชื่อหงส์ค่ะ','Tôi tên Hồng ạ.'],['B','ยินดีที่ได้รู้จักครับ','Rất vui được làm quen.']],q:'Bạn muốn hỏi tên người đối diện. Hãy chọn câu phù hợp.',a:['คุณชื่ออะไรครับ','คุณหิวไหมครับ','ขอบคุณครับ'],ex:'คุณชื่ออะไรครับ = Bạn tên gì ạ?'},
{title:'Gọi đồ ăn',place:'Nhà hàng',lines:[['A','เอาข้าวผัดหนึ่งจานค่ะ','Cho tôi một đĩa cơm rang ạ.'],['B','รับน้ำอะไรดีครับ','Bạn muốn uống gì ạ?'],['A','ขอน้ำเปล่าหนึ่งแก้วค่ะ','Cho tôi một ly nước lọc ạ.'],['B','ได้ครับ','Được ạ.']],q:'Chọn cách gọi một ly nước lọc.',a:['ขอน้ำเปล่าหนึ่งแก้วค่ะ','ขอข้าวผัดค่ะ','ไม่เอาน้ำค่ะ'],ex:'ขอ… = xin/cho tôi…, หนึ่งแก้ว = một ly.'},
{title:'Hỏi giá',place:'Mua sắm',lines:[['A','อันนี้ราคาเท่าไหร่คะ','Cái này bao nhiêu tiền ạ?'],['B','สองร้อยบาทครับ','Hai trăm baht ạ.'],['A','ลดได้ไหมคะ','Có thể giảm giá không ạ?'],['B','ได้ครับ หนึ่งร้อยแปดสิบบาท','Được ạ, một trăm tám mươi baht.']],q:'Câu nào hỏi giá?',a:['ราคาเท่าไหร่คะ','คุณชื่ออะไรคะ','อยู่ที่ไหนคะ'],ex:'ราคา = giá, เท่าไหร่ = bao nhiêu.'},
{title:'Hỏi đường',place:'Đi du lịch',lines:[['A','ขอโทษค่ะ สถานีรถไฟอยู่ที่ไหนคะ','Xin lỗi, ga tàu ở đâu ạ?'],['B','ตรงไปแล้วเลี้ยวซ้ายครับ','Đi thẳng rồi rẽ trái ạ.'],['A','ไกลไหมคะ','Có xa không ạ?'],['B','ไม่ไกลครับ','Không xa ạ.']],q:'ตรงไปแล้วเลี้ยวซ้าย nghĩa là gì?',a:['Đi thẳng rồi rẽ trái','Rẽ phải rồi đi thẳng','Quay lại'],ex:'ตรงไป = đi thẳng; เลี้ยวซ้าย = rẽ trái.'},
{title:'Nhận phòng',place:'Khách sạn',lines:[['A','สวัสดีค่ะ จองห้องไว้ค่ะ','Xin chào, tôi đã đặt phòng ạ.'],['B','ขอชื่อหน่อยครับ','Cho tôi xin tên ạ.'],['A','ชื่อหงส์ค่ะ','Tên Hồng ạ.'],['B','ขอบคุณครับ นี่กุญแจห้องครับ','Cảm ơn ạ, đây là chìa khóa phòng.']],q:'กุญแจห้อง nghĩa là gì?',a:['Chìa khóa phòng','Tên khách','Hóa đơn'],ex:'กุญแจ = chìa khóa, ห้อง = phòng.'},
{title:'Rủ bạn đi chơi',place:'Bạn bè',lines:[['A','พรุ่งนี้ว่างไหม','Ngày mai rảnh không?'],['B','ว่าง ไปไหนดี','Rảnh. Đi đâu nhỉ?'],['A','ไปกินข้าวกันไหม','Đi ăn cùng nhau không?'],['B','ไปสิ','Đi chứ.']],q:'พรุ่งนี้ nghĩa là gì?',a:['Ngày mai','Hôm qua','Hôm nay'],ex:'พรุ่งนี้ = ngày mai.'}
];
// Approximate Latin reading aids; not a tone-marking transliteration system.
const grammarReading=[
['chan kin khao','khao duem nam','rao rian phasa thai'],
['sawatdi kha','khop khun khrap','khun sabai di mai kha'],
['chan mai kin nuea','khao mai pai rong rian','rao mai chop kafae'],
['khun chop cha mai','khun hio mai','khao pai mai'],
['khun chue arai','hong nam yu thi nai','khrai ma'],
['ban yai','ahan aroi mak','nam yen'],
['nak rian sam khon','nang sue song lem','nam song kaeo'],
['chan kamlang an nang sue','rao cha pai talat','khao kin khao laeo'],
['chan yak kin khao','khun tong pai','chan phut phasa thai dai'],
['chan chop cha tae mai chop kafae','chan sue khao lae khai','chan yu ban phro fon tok']
];
const dialogReading=[
['sawatdi kha','sawatdi khrap khun chue arai khrap','chan chue hong kha','yindi thi dai ruchak khrap'],
['ao khao phat nueng chan kha','rap nam arai di khrap','kho nam plao nueng kaeo kha','dai khrap'],
['an ni rakha thao rai kha','song roi bat khrap','lot dai mai kha','dai khrap nueng roi paet sip bat'],
['kho thot kha sathani rot fai yu thi nai kha','trong pai laeo liao sai khrap','klai mai kha','mai klai khrap'],
['sawatdi kha chong hong wai kha','kho chue noi khrap','chue hong kha','khop khun khrap ni kunchae hong khrap'],
['phrung ni wang mai','wang pai nai di','pai kin khao kan mai','pai si']
];
units.push(...extraGrammarRecords.map(({readings,...u})=>u));
grammarReading.push(...extraGrammarRecords.map(u=>u.readings));
dialogs.push(...extraDialogueRecords.map(record=>({title:record.title,place:record.place})));
let commTab='grammar',unitIdx=Math.min(units.length-1,db.commCursor.grammar||0),dialogIdx=Math.min(dialogs.length-1,db.commCursor.dialog||0),sentenceIdx=Math.min(units.length*3-1,db.commCursor.sentence||0),sentenceOrder=[],sentenceChosen=[],sentenceResult='',listeningMode=false,listenIndex=0,listenOptions=[],listenResult='',savedTab='words',savedSearch='',reviewDeck=[],reviewPos=0,reviewShow=false,reviewKind='due',reviewRunning=false;
const sentenceData=units.flatMap((u,i)=>u.pairs.filter(p=>p[0].includes(' ')).map(p=>({parts:p[0].split(' '),vi:p[1],unit:i})));
const vocabDeck=topics.flatMap(t=>t.words.map(w=>({th:w.word,vi:w.vi,topic:t.title})));
function completeComm(key){if(!db.commDone.includes(key)){db.commDone.push(key);activity()}save()}
function openComm(tab){if(commTab==='sentence'&&tab!=='sentence')stopSentenceSpeech();if(commTab==='dialog'&&dialogPage==='stories'&&tab!=='dialog')window.speechSynthesis?.cancel();commTab=tab;if(tab==='sentence')prepareSentence();if(tab==='listen')prepareListening();go(7)}
function commView(){
app.innerHTML='<section class="communication"><div class="row"><div><h2>Giao tiếp tiếng Thái</h2><p class="muted">Từ cấu trúc câu đến phản xạ thực tế</p></div>'+styleSwitcher()+'</div><div class="learning-tabs">'+[['grammar','Ngữ pháp'],['sentence','Ghép câu'],['dialog','Hội thoại'],['listen','Luyện nghe']].map(([key,label])=>'<button class="'+(commTab===key?'on':'')+'" onclick="openComm(\''+key+'\')">'+label+'</button>').join('')+'</div><div id="commBody"></div></section>';
if(commTab==='grammar')grammarView();else if(commTab==='sentence')sentenceView();else if(commTab==='dialog')dialogView();else listeningView();
}
function miniQuiz(item,id){return '<div class="mini-test"><h3>Tự kiểm tra</h3><p>'+esc(item.q)+'</p><div class="choices">'+shuffle(item.a.map((_,i)=>i)).map(i=>'<button onclick="commAnswer(this,'+i+','+jsarg(id)+')">'+esc(item.a[i])+'</button>').join('')+'</div><div id="commFeedback" role="status"></div></div>'}
function commAnswer(btn,i,key){let item=key.startsWith('g:')?units[unitIdx]:dialogFor(dialogIdx);document.querySelectorAll('.mini-test .choices button').forEach(b=>{b.disabled=true;if(b.textContent===item.a[0])b.classList.add('good')});if(i!==0)btn.classList.add('bad');else {completeComm(key);let el=$('.comm-list .on small');if(el)el.textContent='✓';let count=$('.comm-list p');if(count)count.textContent=db.commDone.filter(k=>k.startsWith('g:')).length+'/'+units.length+' bài đạt'}$('#commFeedback').innerHTML='<div class="feedback '+(i===0?'good':'bad')+'"><b>'+(i===0?'Chính xác!':'Đáp án: '+esc(item.a[0]))+'</b><p>'+esc(item.ex)+'</p></div>'+(i!==0?'<button class="on" onclick="commView()">Thử lại</button>':'<button class="primary" onclick="'+(key.startsWith('g:')?"selectUnit((unitIdx+1)%units.length)":"selectDialog((dialogIdx+1)%dialogs.length)")+'">Bài tiếp theo</button>')}
function selectUnit(i){unitIdx=db.commCursor.grammar=i;save();commView()}
function grammarView(){
 let u=units[unitIdx];
 const examples=u.pairs.map(([p,v],j)=>{
   const a=stylePair(p,v,grammarReading[unitIdx][j]);const th=a.p.replaceAll(' ','');
   const altStyle=speechStyle==='male'?'female':speechStyle==='female'?'male':p.includes('ครับ')?'female':'male';
   const other=stylePair(p,v,grammarReading[unitIdx][j],altStyle),altTh=other.p.replaceAll(' ','');
   const alternative=th===altTh?'':'<div class="alternate-example"><small>'+styleLabel(altStyle)+'</small><strong lang="th">'+altTh+'</strong>'+audioBtn(altTh)+'</div>';
   return '<div class="word"><div class="row"><strong lang="th">'+th+'</strong>'+audioBtn(th)+savedWordButton(th,a.v)+'</div><p>'+a.v+'</p><div class="reading">'+a.reading+'</div><small>'+a.p.split(' ').map(esc).join(' · ')+'</small>'+alternative+'</div>'
 }).join('');
 $('#commBody').innerHTML='<div class="layout"><section class="panel study"><span class="purple">Bài '+(unitIdx+1)+' / '+units.length+'</span><h2>'+u.title+'</h2><div class="rule-box">'+esc(u.rule)+'</div><p>'+u.note+'</p>'+(unitIdx===1?particleGuide():'')+'<h3>Đọc và nghe ví dụ</h3><small>Phiên âm Latin gợi cách đọc, không thể hiện thanh điệu, trừ phần được ghi chú riêng. Hãy đối chiếu bằng nút Nghe.</small>'+examples+miniQuiz(u,'g:'+unitIdx)+'</section><section class="panel roadmap comm-list"><h3>Ngữ pháp cơ bản</h3><p class="muted">'+db.commDone.filter(k=>k.startsWith('g:')).length+'/'+units.length+' bài đạt</p>'+units.map((u,i)=>'<button class="'+(i===unitIdx?'on':'')+'" onclick="selectUnit('+i+')"><span>'+u.title+'</span><small>'+(db.commDone.includes('g:'+i)?'✓':'')+'</small></button>').join('')+'</section></div>';
 if(unitIdx===1)particleQuizView();
}
// Enqueue each selected Thai word, rather than cancelling the previous word on a quick tap.
let sentenceSpeechEpoch=0;
let sentenceAudioIssue='';
function stopSentenceSpeech(){sentenceSpeechEpoch++;sentenceAudioIssue='';window.speechSynthesis?.cancel()}
function sentenceVoice(){return preferredThaiVoice()}
function sentenceAudioFallback(word,epoch){
 if(epoch!==sentenceSpeechEpoch)return;
 sentenceAudioIssue=word;
 const notice=$('#sentenceAudioNotice');
 if(notice)notice.innerHTML='Thiết bị chưa đọc được tiếng Thái. <a target="_blank" rel="noopener noreferrer" href="https://translate.google.com/?sl=th&tl=vi&text='+encodeURIComponent(word)+'&op=translate">Nghe từ trên Google Dịch</a>';
}
function speakSentenceWord(word,replay=false){
 if(!word)return;
 const synth=window.speechSynthesis,voice=sentenceVoice(),epoch=sentenceSpeechEpoch;
 if(!synth||!voice||typeof SpeechSynthesisUtterance==='undefined'){sentenceAudioFallback(word,epoch);return}
 sentenceAudioIssue='';
 const notice=$('#sentenceAudioNotice');if(notice)notice.textContent='';
 if(replay)synth.cancel();
 const utterance=new SpeechSynthesisUtterance(word);
 utterance.lang='th-TH';utterance.voice=voice;utterance.rate=playbackRate();
 utterance.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))sentenceAudioFallback(word,epoch)};
 try{synth.speak(utterance)}catch{sentenceAudioFallback(word,epoch)}
}
function hearSelectedSentence(){speakSentenceWord(sentenceChosen.map(i=>sentenceFor(sentenceIdx).parts[i]).join(''),true)}
function prepareSentence(){stopSentenceSpeech();let s=sentenceFor(sentenceIdx);sentenceOrder=shuffle(s.parts.map((_,i)=>i));sentenceChosen=[];sentenceResult=''}
function sentenceView(){let s=sentenceFor(sentenceIdx);if(!sentenceOrder.length)prepareSentence();let selected=sentenceChosen.map(i=>s.parts[i]);$('#commBody').innerHTML='<section class="panel practice-panel"><div class="row"><b class="purple">Câu '+(sentenceIdx+1)+'/'+sentenceData.length+'</b><span class="muted">'+db.commDone.filter(k=>k.startsWith('s:')).length+' câu đạt</span></div><progress max="'+sentenceData.length+'" value="'+db.commDone.filter(k=>k.startsWith('s:')).length+'"></progress><p class="muted">Sắp xếp các từ thành câu tiếng Thái theo mẫu đã học</p><h2>'+esc(s.vi)+'</h2><div class="sentence-drop" lang="th">'+(selected.length?sentenceChosen.map((i,j)=>'<button '+(sentenceResult?'disabled':'')+' onclick="removeSentence('+j+')">'+esc(s.parts[i])+'</button>').join(''):'<span>Chọn từ ở bên dưới</span>')+'</div><div class="sentence-tiles">'+sentenceOrder.map(i=>'<button '+(sentenceChosen.includes(i)||sentenceResult?'disabled':'')+' class="'+(sentenceChosen.includes(i)?'used':'')+'" onclick="chooseSentence('+i+')">'+s.parts[i]+'</button>').join('')+'</div><div class="sentence-audio">'+(selected.length&&!sentenceResult?'<button class="on" onclick="hearSelectedSentence()">'+icon(5)+' Nghe phần đã chọn</button>':'')+'<div id="sentenceAudioNotice" role="status"></div></div><div id="sentenceFeedback" role="status">'+sentenceResult+'</div><div class="row"><button class="on" onclick="nextSentence(-1)" '+(sentenceIdx===0?'disabled':'')+'>Câu trước</button><button class="on" onclick="prepareSentence();sentenceView()">Làm lại</button><button class="on" onclick="nextSentence(1)">Câu sau</button></div><div class="actions">'+(sentenceResult?'<button class="primary full" onclick="nextSentence(1)">Tiếp tục luyện</button>':'<button class="primary full" onclick="checkSentence(false)" '+(sentenceChosen.length!==s.parts.length?'disabled':'')+'>Kiểm tra</button><button class="full" onclick="checkSentence(true)">Xem đáp án</button>')+'</div></section>'}
function chooseSentence(i){let word=sentenceFor(sentenceIdx).parts[i];if(!word||sentenceChosen.includes(i)||sentenceResult)return;sentenceChosen.push(i);sentenceView();speakSentenceWord(word)}
function removeSentence(i){sentenceChosen.splice(i,1);sentenceView();if(sentenceAudioIssue)sentenceAudioFallback(sentenceAudioIssue,sentenceSpeechEpoch)}
function nextSentence(step){sentenceIdx=db.commCursor.sentence=(sentenceIdx+step+sentenceData.length)%sentenceData.length;save();prepareSentence();sentenceView()}
function checkSentence(reveal){stopSentenceSpeech();let s=sentenceFor(sentenceIdx),correct=sentenceChosen.map(i=>s.parts[i]).join(' ')===s.parts.join(' ');if(correct&&!reveal)completeComm('s:'+sentenceIdx);sentenceResult='<div class="feedback '+(correct&&!reveal?'good':reveal?'':'bad')+'"><b>'+(reveal?'Đáp án':correct?'Chính xác!':'Chưa đúng. Hãy xem cách sắp xếp:')+'</b><p lang="th">'+s.parts.join('')+'</p>'+audioBtn(s.parts.join(''))+'</div>';sentenceView()}
let dialogSearch="";
function filterDialogList(value){dialogSearch=value;const q=foldTopicText(value.trim());let count=0;document.querySelectorAll("[data-dialog-id]").forEach(b=>{const d=dialogs[Number(b.dataset.dialogId)],match=!q||foldTopicText(d.title+" "+d.place).includes(q);b.hidden=!match;if(match)count++});const c=$("#dialogSearchCount");if(c)c.textContent=count+" / "+dialogs.length+" hội thoại"}
function selectDialog(i){dialogIdx=db.commCursor.dialog=i;save();commView()}
function dialogView(){
 if(dialogPage==='stories')return storyView();
 let d=dialogFor(dialogIdx),casual=dialogIdx===5||d.casual;
 $('#commBody').innerHTML=dialogSwitch()+'<div class="layout"><section class="panel study"><div class="row"><h2>'+d.title+'</h2><span class="muted">'+d.place+'</span></div><p>Nghe từng lượt, đọc theo và thử nhắc lại mà không nhìn nghĩa. Phiên âm Latin chỉ gợi cách đọc, không thể hiện thanh điệu.</p><div class="dialog-speaker-note">'+(casual?'Hội thoại giữa bạn bè: có thể lược trợ từ lịch sự.':'Vai A là bạn, dùng cách nói '+(speechStyle==='male'?'nam':'nữ')+'. Vai B dùng cách nói '+(speechStyle==='male'?'nữ':'nam')+' để bạn nghe và phân biệt.')+'</div><div class="dialogue">'+d.lines.map(({who,th,vi,reading,speaker})=>'<div class="dialog-turn '+(who==='B'?'other':'')+'"><span class="speaker">'+who+'</span><div><span class="speaker-style">'+speaker+'</span><strong lang="th">'+th+'</strong><div class="reading">'+reading+'</div><details><summary>Xem nghĩa</summary>'+vi+'</details><div class="row">'+audioBtn(th)+savedWordButton(th,vi)+'</div></div></div>').join('')+'</div>'+miniQuiz(d,'d:'+dialogIdx)+'</section><section class="panel roadmap comm-list"><h3>Tình huống</h3><label for="dialogSearch">Tìm hội thoại</label><input class="catalog-search" id="dialogSearch" placeholder="Ví dụ: ngân hàng" value="'+esc(dialogSearch)+'" oninput="filterDialogList(this.value)"><small id="dialogSearchCount"></small><div class="dialog-results">'+dialogs.map((d,i)=>'<button data-dialog-id="'+i+'" class="'+(i===dialogIdx?'on':'')+'" onclick="selectDialog('+i+')"><span>'+d.title+'</span><small>'+(db.commDone.includes('d:'+i)?'✓':'')+'</small></button>').join('')+'</div></section></div>';filterDialogList(dialogSearch);
}
function prepareListening(){listenIndex=Math.floor(Math.random()*vocabDeck.length);let w=vocabDeck[listenIndex];listenOptions=shuffle([w.vi,...shuffle([...new Set(vocabDeck.filter(v=>v.vi!==w.vi&&v.topic===w.topic).map(v=>v.vi))]).slice(0,3)]);listenResult=''}
function listeningView(){let w=vocabDeck[listenIndex];if(!listenOptions.length)prepareListening();w=vocabDeck[listenIndex];$('#commBody').innerHTML='<section class="panel practice-panel"><p class="purple">Nghe và nhận diện từ</p><h2>Nghe từ tiếng Thái rồi chọn nghĩa</h2><div class="listen-prompt">'+audioBtn(w.th)+'<p class="muted">'+esc(w.topic)+'</p><details><summary>Không nghe được? Xem chữ Thái</summary><span lang="th">'+w.th+'</span></details></div><div class="answers">'+listenOptions.map((v,i)=>'<button '+(listenResult?'disabled':'')+' class="'+(listenResult&&v===w.vi?'good':'')+'" onclick="listenAnswer('+i+')">'+esc(v)+'</button>').join('')+'</div><div role="status">'+listenResult+'</div><button class="primary full" onclick="prepareListening();listeningView()">Từ khác</button></section>'}
function listenAnswer(i){let w=vocabDeck[listenIndex],correct=listenOptions[i]===w.vi;recordStudyWord(w.th,w.vi,correct);listenResult='<div class="feedback '+(correct?'good':'bad')+'"><b>'+(correct?'Chính xác!':'Đáp án đúng')+'</b><p lang="th">'+w.th+'</p><p>'+esc(w.vi)+'</p>'+savedWordButton(w.th,w.vi)+'</div>';listeningView()}
function savedTabs(){return '<div class="learning-tabs"><button class="'+(savedTab==='words'?'on':'')+'" onclick="savedTab=\'words\';render()">Từ và câu đã lưu ('+Object.keys(db.wordBookmarks).length+')</button><button class="'+(savedTab==='letters'?'on':'')+'" onclick="savedTab=\'letters\';render()">Chữ cái đã lưu ('+saved().length+')</button></div>'}
function savedView(){app.innerHTML='<section class="panel"><div class="row"><h2>Từ đã lưu</h2><button class="primary" onclick="startReview(\'saved\')">Ôn flashcard</button></div>'+savedTabs()+'<input class="saved-search" placeholder="Tìm tiếng Thái hoặc nghĩa tiếng Việt" aria-label="Tìm từ đã lưu" oninput="savedSearch=this.value;renderSavedList()"><div id="savedList"></div></section>';$('.saved-search').value=savedSearch;renderSavedList()}
function renderSavedList(){let q=savedSearch.toLowerCase().trim(),words=Object.values(db.wordBookmarks).filter(w=>(w.th+' '+w.vi).toLowerCase().includes(q));$('#savedList').innerHTML=words.length?'<div class="saved-list">'+words.map(w=>'<div class="row word"><div><strong lang="th">'+esc(w.th)+'</strong><p>'+esc(w.vi)+'</p></div><div class="row">'+audioBtn(w.th)+savedWordButton(w.th,w.vi)+'</div></div>').join('')+'</div>':'<div class="empty-state">'+(q?'Không tìm thấy từ phù hợp.':'Chưa có từ đã lưu. Nhấn Lưu ở các bài từ vựng, ngữ pháp hoặc hội thoại.')+'<button class="on" onclick="go(4)">Mở từ vựng</button></div>'}
function reviewView(){
if(reviewRunning&&reviewPos>=reviewDeck.length)reviewRunning=false;
if(reviewRunning){renderReviewCard();return}
let count=Object.keys(db.reviewWords).length;
app.innerHTML='<section class="panel review-panel"><h2>Ôn tập thông minh</h2><p class="muted">Ôn từ đã gặp theo lịch lặp lại ngắt quãng. Từ khó được đưa về lượt ôn sớm hơn.</p><div class="review-summary"><div><strong>'+dueWords().length+'</strong><span>Đến hạn hôm nay</span></div><div><strong>'+count+'</strong><span>Từ trong bộ ôn</span></div><div><strong>'+Object.keys(db.wordBookmarks).length+'</strong><span>Từ đã lưu</span></div></div><div class="actions"><button class="primary" onclick="startReview(\'due\')" '+(!dueWords().length?'disabled':'')+'>Ôn từ đến hạn</button><button class="on" onclick="startReview(\'all\')" '+(!count?'disabled':'')+'>Ôn tất cả</button><button class="on" onclick="startReview(\'saved\')" '+(!Object.keys(db.wordBookmarks).length?'disabled':'')+'>Ôn từ đã lưu</button><button class="on" onclick="startReview(\'difficult\')" '+(!difficultWords().length?'disabled':'')+'>Ôn từ hay sai · '+difficultWords().length+'</button></div><div class="review-tip"><h3>Lịch ôn hoạt động thế nào?</h3><p>Quên: ôn lại sau 10 phút. Nhớ: tăng khoảng cách ôn lần lượt 1, 3, 7, 14, 30 ngày. Từ làm sai trong bài học được đưa vào bộ ôn. Khi đến hạn, từ từng quên nhiều lần được ưu tiên trước.</p></div><button class="on" onclick="go(4)">Học thêm từ vựng</button></section>'
}
function startReview(kind){reviewKind=kind;let pool=kind==='saved'?Object.values(db.wordBookmarks):kind==='all'?Object.values(db.reviewWords):kind==='difficult'?difficultWords():dueWords();if(!pool.length){tell('Chưa có từ để ôn. Học hoặc lưu một từ trước nhé.');return}reviewDeck=(kind==='due'||kind==='difficult'?pool:shuffle(pool)).slice(0,30);reviewPos=0;reviewShow=false;reviewRunning=true;go(8)}
function renderReviewCard(){let w=reviewDeck[reviewPos];if(!w){app.innerHTML='<section class="panel practice-panel"><h2>Hoàn thành lượt ôn</h2><p>Đã ôn '+reviewDeck.length+' từ. Lịch ôn được cập nhật trên thiết bị này.</p><button class="primary" onclick="reviewRunning=false;reviewView()">Về ôn tập</button></section>';return}
app.innerHTML='<section class="panel practice-panel"><div class="row"><b class="purple">Flashcard '+(reviewPos+1)+'/'+reviewDeck.length+'</b><button onclick="reviewRunning=false;reviewView()">Thoát</button></div><progress max="'+reviewDeck.length+'" value="'+reviewPos+'"></progress><div class="flashcard"><p class="muted">Thử nhớ nghĩa trước khi lật thẻ</p><strong lang="th">'+esc(w.th)+'</strong>'+audioBtn(w.th)+(reviewShow?'<div class="flash-meaning">'+esc(w.vi)+'</div>':'<button class="on" onclick="reviewShow=true;renderReviewCard()">Lật thẻ</button>')+'</div>'+(reviewShow?'<div class="answers"><button class="bad" onclick="rateReview(false)">Chưa nhớ</button><button class="good" onclick="rateReview(true)">Đã nhớ</button></div>':'')+'</section>'}
function rateReview(ok){let w=reviewDeck[reviewPos];updateReviewRating(w,ok);reviewPos++;reviewShow=false;renderReviewCard()}
render();
