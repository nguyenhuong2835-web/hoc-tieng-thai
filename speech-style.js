// Cách nói denotes the chosen speaking style, not a required gender identity.
const speechStyles=['both','female','male'];
let speechStyle=speechStyles.includes(db.speechStyle)?db.speechStyle:'both';
const styleLabel=s=>s==='male'?'Nam':s==='female'?'Nữ':'Cả hai';
function syncSpeechStyle(){const el=$('#speechStyleSelect');if(el)el.value=speechStyle}
function setSpeechStyle(value){
 if(!speechStyles.includes(value)||speechStyle===value)return;
 speechStyle=db.speechStyle=value;save();syncSpeechStyle();
 if(mode===7){if(commTab==='sentence')prepareSentence();else stopSentenceSpeech();commView()}
 tell('Đã chọn cách nói: '+styleLabel(value));
}
// Explicitly adapt the few examples whose polite particle or first-person pronoun changes.
// Core grammar without a gendered pronoun or politeness particle stays unchanged.
function stylePair(p,v,reading,style=speechStyle){
 if(style==='both')return {p,v,reading};
 const tokens=p.split(' '),last=tokens.at(-1),question=last==='คะ'||v.includes('?');
 if(style==='male'&&tokens[0]==='ฉัน'){tokens[0]='ผม';reading=reading.replace(/^chan\b/,'phom')}
 if(['ค่ะ','คะ','ครับ'].includes(last)){
   tokens[tokens.length-1]=style==='male'?'ครับ':question?'คะ':'ค่ะ';
   v=v.replace(/\s*\((?:nam|nữ)\)/i,'')+' ('+styleLabel(style).toLowerCase()+')';
   reading=reading.replace(/\b(?:kha|khrap)$/i,style==='male'?'khrap':question?'kha (cao)':'kha (xuống)');
 }
 return {p:tokens.join(' '),v,reading}
}
function sentenceFor(i,style=speechStyle){
 const base=sentenceData[i],j=i%3;
 const a=stylePair(base.parts.join(' '),base.vi,grammarReading[base.unit][j],style);
 return {parts:a.p.split(' '),vi:a.v,unit:base.unit}
}
function styleSwitcher(){
 return '<div class="speech-controls"><div class="speech-label">Cách nói của bạn</div><div class="speech-segments" role="group" aria-label="Chọn cách nói">'+[
   ['both','Cả hai'],['female','Nữ'],['male','Nam']
 ].map(([key,label])=>'<button aria-pressed="'+(speechStyle===key)+'" class="'+(speechStyle===key?'on':'')+'" onclick="setSpeechStyle(\''+key+'\')">'+label+'</button>').join('')+'</div><button class="speech-help" onclick="openStyleLesson()">Phân biệt ค่ะ · คะ · ครับ</button></div>';
}
function openStyleLesson(){if(commTab==='sentence')stopSentenceSpeech();commTab='grammar';unitIdx=db.commCursor.grammar=1;save();go(7)}
const particleRows=[
 ['ค่ะ','khâ','Thanh xuống','Nữ','Câu khẳng định, cảm ơn, trả lời'],
 ['คะ','khá','Thanh cao','Nữ','Câu hỏi trực tiếp hoặc gọi lịch sự'],
 ['ครับ','khráp','Thanh cao','Nam','Cả câu khẳng định và câu hỏi']
];
const particleExamples=[
 ['Xin chào ạ','สวัสดีค่ะ','สวัสดีครับ'],
 ['Cảm ơn ạ','ขอบคุณค่ะ','ขอบคุณครับ'],
 ['Bạn khỏe không ạ?','สบายดีไหมคะ','สบายดีไหมครับ']
];
const particleQuestions=[
 {prompt:'Một người nữ chào người khác: สวัสดี ___',answer:'ค่ะ',why:'Lời chào dùng ค่ะ (khâ – thanh xuống) theo cách nói nữ.'},
 {prompt:'Một người nữ hỏi: คุณหิวไหม ___',answer:'คะ',why:'Đây là câu hỏi, dùng คะ (khá – thanh cao).'},
 {prompt:'Một người nam cảm ơn: ขอบคุณ ___',answer:'ครับ',why:'Theo cách nói nam, dùng ครับ (khráp) để lịch sự.'},
 {prompt:'Một người nam hỏi: คุณชื่ออะไร ___',answer:'ครับ',why:'Nam thường vẫn dùng ครับ ở cuối câu hỏi.'},
 {prompt:'Một người nữ trả lời đồng ý: ได้ ___',answer:'ค่ะ',why:'Đây là lời đáp, dùng ค่ะ (thanh xuống).'}
];
let particlePos=0,particleAnswers={};
function particleGuide(){
 return '<section class="particle-guide"><h3>Cách nói lịch sự Nam và Nữ</h3><p>Chọn trợ từ theo phong cách của <b>người nói</b>, không phải giới tính của người đang nghe.</p><div class="particle-grid">'+particleRows.map(([th,latin,tone,who,use])=>'<article class="particle-card '+((speechStyle==='male'&&who==='Nam')||(speechStyle==='female'&&who==='Nữ')?'preferred':'')+'"><small>'+who+'</small><strong lang="th">'+th+'</strong><b>'+latin+' · '+tone+'</b><p>'+use+'</p>'+audioBtn(th)+'</article>').join('')+'</div><div class="polite-compare"><div class="comparison-head"><span>Tình huống</span><b>Nữ</b><b>Nam</b></div>'+particleExamples.map(([vi,f,m])=>'<div class="comparison-row"><span>'+vi+'</span><div lang="th"><strong>'+f+'</strong>'+audioBtn(f)+'</div><div lang="th"><strong>'+m+'</strong>'+audioBtn(m)+'</div></div>').join('')+'</div><div class="pronoun-note"><b>Đại từ “tôi”</b><p><span lang="th">ผม</span> (phǒm) thường dùng trong cách nói lịch sự của nam; <span lang="th">ฉัน</span> (chǎn) thường gặp trong giao tiếp thân mật và trung tính hơn, không chỉ giới hạn ở nữ; <span lang="th">ดิฉัน</span> (dì-chǎn) là cách nói nữ trang trọng hơn.</p><p class="muted">Đây là quy tắc cơ bản. Trong giao tiếp thực tế, cách xưng hô còn phụ thuộc hoàn cảnh, quan hệ và sở thích của người nói.</p></div><div id="particleQuiz"></div><p class="muted">Tham khảo: <a class="grammar-source" target="_blank" rel="noopener noreferrer" href="https://thaivoicelanguageschool.com/thai-language/polite-particles/">Thai Voice Language School</a>.</p></section>';
}
function particleQuizView(){
 const el=$('#particleQuiz');if(!el)return;const q=particleQuestions[particlePos],chosen=particleAnswers[particlePos],done=Object.keys(particleAnswers).length;
 el.innerHTML='<section class="particle-drill"><div class="row"><h3>Phân biệt trợ từ</h3><small>Câu '+(particlePos+1)+'/'+particleQuestions.length+'</small></div><p>'+q.prompt+'</p><div class="choices">'+['ค่ะ','คะ','ครับ'].map(w=>'<button lang="th" onclick="answerParticle(\''+w+'\')" '+(chosen?'disabled':'')+' class="'+(chosen?(w===q.answer?'good':w===chosen?'bad':''):'')+'">'+w+'</button>').join('')+'</div>'+(chosen?'<div class="feedback '+(chosen===q.answer?'good':'bad')+'"><b>'+(chosen===q.answer?'Chính xác!':'Đáp án đúng: '+q.answer)+'</b><p>'+q.why+'</p>'+audioBtn(q.answer)+'</div>':'')+'<div class="row"><button class="on" onclick="moveParticle(-1)" '+(particlePos===0?'disabled':'')+'>Câu trước</button><button class="on" onclick="resetParticle()">Làm lại</button><button class="on" onclick="moveParticle(1)" '+(particlePos===particleQuestions.length-1?'disabled':'')+'>Câu sau</button></div><small>'+done+'/'+particleQuestions.length+' đã trả lời</small></section>';
}
function answerParticle(word){if(particleAnswers[particlePos])return;particleAnswers[particlePos]=word;activity();particleQuizView()}
function moveParticle(delta){particlePos=Math.max(0,Math.min(particleQuestions.length-1,particlePos+delta));particleQuizView()}
function resetParticle(){particleAnswers={};particlePos=0;particleQuizView()}
// Alternative dialogue lines are authored per speaker and sentence type, not by bulk replacing particles.
// On selecting Nam, A uses a masculine speaking style and B illustrates the feminine style.
const dialogAlternate=[
 [['สวัสดีครับ','sawatdi khrap'],['สวัสดีค่ะ คุณชื่ออะไรคะ','sawatdi kha khun chue arai kha'],['ผมชื่อหงส์ครับ','phom chue hong khrap'],['ยินดีที่ได้รู้จักค่ะ','yindi thi dai ruchak kha']],
 [['เอาข้าวผัดหนึ่งจานครับ','ao khao phat nueng chan khrap'],['รับน้ำอะไรดีคะ','rap nam arai di kha'],['ขอน้ำเปล่าหนึ่งแก้วครับ','kho nam plao nueng kaeo khrap'],['ได้ค่ะ','dai kha']],
 [['อันนี้ราคาเท่าไหร่ครับ','an ni rakha thao rai khrap'],['สองร้อยบาทค่ะ','song roi bat kha'],['ลดได้ไหมครับ','lot dai mai khrap'],['ได้ค่ะ หนึ่งร้อยแปดสิบบาท','dai kha nueng roi paet sip bat']],
 [['ขอโทษครับ สถานีรถไฟอยู่ที่ไหนครับ','kho thot khrap sathani rot fai yu thi nai khrap'],['ตรงไปแล้วเลี้ยวซ้ายค่ะ','trong pai laeo liao sai kha'],['ไกลไหมครับ','klai mai khrap'],['ไม่ไกลค่ะ','mai klai kha']],
 [['สวัสดีครับ จองห้องไว้ครับ','sawatdi khrap chong hong wai khrap'],['ขอชื่อหน่อยค่ะ','kho chue noi kha'],['ชื่อหงส์ครับ','chue hong khrap'],['ขอบคุณค่ะ นี่กุญแจห้องค่ะ','khop khun kha ni kunchae hong kha']],
 []
];
function dialogFor(idx,style=speechStyle){
 if(idx>=6)return extraDialogFor(extraDialogueRecords[idx-6],style);
 const base=dialogs[idx],male=style==='male',casual=idx===5;
 const lines=base.lines.map(([who,th,vi],j)=>{
  const alt=male?dialogAlternate[idx]?.[j]:null;
  return {who,th:alt?alt[0]:th,vi,reading:alt?alt[1]:dialogReading[idx][j],speaker:casual?(who==='A'?'Bạn · thân mật':'Bạn bè · thân mật'):(who==='A'?'Bạn · ':'Đối phương · ')+(male?(who==='A'?'Nam':'Nữ'):(who==='A'?'Nữ':'Nam'))};
 });
 let a=base.a.slice(),ex=base.ex;
 if(idx===0&&!male){a=['คุณชื่ออะไรคะ','คุณหิวไหมคะ','ขอบคุณค่ะ'];ex='คุณชื่ออะไรคะ = Bạn tên gì ạ?'}
 if(idx===1&&male){a=['ขอน้ำเปล่าหนึ่งแก้วครับ','ขอข้าวผัดครับ','ไม่เอาน้ำครับ']}
 if(idx===2&&male){a=['ราคาเท่าไหร่ครับ','คุณชื่ออะไรครับ','อยู่ที่ไหนครับ']}
 return {...base,lines,a,ex};
}
