const paths=['M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21','M3 4H21V20H3ZM10 9L15 12L10 15Z','M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9ZM20 2V6M18 4H22','M5 3H19V22L12 17L5 22Z','M7 4L20 12L7 20Z','M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19','M4 16L17 3L21 7L8 20L3 21ZM14 6L18 10','M4 12L10 18L21 6']
function icon(i,f=false){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" fill="'+(f?'currentColor':'none')+'"><path d="'+paths[i]+'"/></svg>'}
const $=s=>document.querySelector(s),all=letters.concat(vowels),groups=['Tất cả','Trung','Cao','Thấp','Ngắn','Dài','Khác'],colors=['','#9973f8','#f6a33a','#32bfa1','#9973f8','#f6a33a','#32bfa1']
let db={saved:[],known:[],done:[],notes:{},day:0},mode=6,v=0,filter=0,x=letters[0],popup=false,timer
try{Object.assign(db,JSON.parse(localStorage.sabai||'{}'));x=all.find(a=>a.c===db.last)||x;v=+(x.k>3)}catch{}
function tell(msg){toast.textContent=msg;clearTimeout(timer);timer=setTimeout(()=>toast.textContent='',4100)}
function save(){try{localStorage.sabai=JSON.stringify(db)}catch{tell('Trình duyệt chưa cho phép lưu tiến độ.')}}
function toggle(key,c){db[key]=db[key].includes(c)?db[key].filter(y=>y!==c):[...db[key],c];save()}
const saved=()=>all.filter(a=>db.saved.includes(a.c)),pool=()=>mode===3?saved():(v?vowels:letters).filter(a=>!filter||a.k===filter)
function go(i){if(mode===7&&commTab==='sentence'&&i!==7)stopSentenceSpeech();if(mode===7&&commTab==='dialog'&&dialogPage==='stories'&&i!==7)window.speechSynthesis?.cancel();mode=i;popup=false;filter=0;if(i===2)return quiz(0);render()}
function render(){
$('nav').innerHTML=['Bảng chữ cái','Lộ trình','Ghép vần','Giao tiếp','Ôn tập','Dịch'].map((a,j)=>{const i=[0,6,4,7,8,5][j];const selected=mode===i||(i===6&&(mode===1||mode===9));return `<button class="${selected?'on':''}" ${selected?'aria-current="page"':''} onclick="go(${i})"><span class="nav-icon">${i===5?'<span class="language" aria-hidden="true">ก/A</span>':i===0?'<span class="nav-letter" aria-hidden="true">ก</span>':icon(({6:0,4:6,7:2,8:7})[i]??2)}</span><span class="nav-label">${a}</span></button>`}).join('')
updateBubble();syncSpeechStyle()
$('.hero').hidden=mode!==6
document.body.dataset.page=String(mode)
$('main').classList.toggle('inner-page',mode!==6)
if(mode===6)return pathHomeView()
if(mode===9)return dailyView()
if(mode===7)return commView()
if(mode===8)return reviewView()
if(mode===3&&savedTab==='words')return savedView()
if(mode===5)return translateView()
if(mode===4)return spelling()
if(mode===1)return lesson()
if(mode===2)return question()
let list=pool()
if(!list.length){app.innerHTML='<section class="panel">'+savedTabs()+'<h2>Chưa có chữ nào được lưu</h2><p class="foot">Chọn một chữ rồi nhấn biểu tượng đánh dấu để ôn lại ở đây.</p><button class="primary" onclick="go(0)">Mở bảng chữ cái</button></section>';return}
if(!list.includes(x))x=list[0]
let head=mode===3?savedTabs()+`<div class="row"><h2>Chữ đã lưu · ${list.length}</h2><button class="on" onclick="quiz(2)">Ôn chữ đã lưu</button></div><br>`:`<div class="alphabet-heading"><h1>Bảng chữ cái</h1><p>Nghe, nhận diện và tập viết từng chữ.</p></div><div class="tabs">${['Phụ âm','Nguyên âm'].map((a,i)=>`<button class="${v===i?'on':''}" onclick="v=${i};filter=0;render()">${a} <small>${i?28:44}</small></button>`).join('')}</div><div class="filters">${[0,...(v?[4,5,6]:[1,2,3])].map(i=>`<button class="${filter===i?'on':''}" onclick="filter=${i};render()">${i?dot(i):''}${groups[i]}</button>`).join('')}<button onclick="quiz(v)">Luyện tập</button></div>`
let known=db.known.includes(x.c),marked=db.saved.includes(x.c),isV=x.k>3,learned=alphabetLearned()
const legend=`<div class="alphabet-progress"><span><i class="alphabet-learned-swatch" aria-hidden="true"></i> Đã học <b>${list.filter(a=>learned.has(a.c)).length}/${list.length}</b></span><span> <b class="alphabet-known-mark">✓</b> Đã thuộc</span></div>`
app.innerHTML=`<div class="layout"><section>${head}${legend}<div class="grid">${list.map((a,i)=>`<button class="tile ${a===x?'on':''} ${learned.has(a.c)?'learned':''}" aria-label="${a.c.replace('–','ก')} · ${a.r}${learned.has(a.c)?' · Đã học':' · Chưa học'}${db.known.includes(a.c)?' · Đã thuộc':''}" onclick="pick(${i})">${dot(a.k)}${db.known.includes(a.c)?'<b class="tick">✓</b>':''}<strong lang="th">${a.c.replace('–','ก')}</strong><small>${a.r}</small></button>`).join('')}</div><p class="foot muted">${v?'Dùng ก làm phụ âm mẫu để thấy vị trí nguyên âm. Cách đọc gần đúng, chữ lặp gợi âm dài.':'Tên chữ được ghi theo hệ La-tinh RTGS, không thể hiện thanh điệu. ฃ và ฅ hiện ít dùng.'}</p></section>
<aside class="${popup?'popup':''}"><div class="row"><span class="badge" style="--color:${colors[x.k]}">${dot(x.k)}${isV?'Nguyên âm':'Phụ âm'} ${groups[x.k].toLowerCase()}</span><button class="square ${marked?'on':''}" aria-label="${marked?'Bỏ lưu':'Lưu chữ'}" onclick="toggle('saved',x.c);render()">${icon(3,marked)}</button>${popup?'<button class="square" onclick="popup=false;render()">Đóng</button>':''}</div>
${learned.has(x.c)?'<p class="alphabet-learned-status">Đã học</p>':''}<div class="big" lang="th">${x.c.replace('–','ก')}</div><h2>${x.r}</h2><button class="listen" onclick="speak()">${icon(5)} Nghe ${isV?'ví dụ':'phát âm'}</button><div class="row example"><span lang="th">${x.w}</span><b>${x.m}</b></div>
<button class="write" onclick="pad.showModal();trace()">${icon(6)} Tập viết</button><hr><div class="row muted"><span>Đã thuộc ${list.filter(a=>db.known.includes(a.c)).length}/${list.length}</span><button class="${known?'good':'primary'}" onclick="toggle('known',x.c);render()">${icon(7)}${known?'Bỏ đánh dấu':'Đã thuộc'}</button></div></aside></div>`
}
function dot(k){return '<i class="dot" style="--color:'+colors[k]+'"></i>'}
function pick(i){x=pool()[i];db.last=x.c;save();popup=matchMedia('(max-width:820px)').matches;render()}
function speak(){say(x.s,$(".listen"))}
function say(word,btn){let synth=window.speechSynthesis,voice=preferredThaiVoice(),fallback=()=>{let box=btn;if(box)box.id==="repeatSound"?window.open("https://translate.google.com/?sl=th&tl=vi&text="+encodeURIComponent(word),"_blank","noopener"):box.outerHTML=`<a class="listen" target="_blank" rel="noopener" href="https://translate.google.com/?sl=th&tl=vi&text=${encodeURIComponent(word)}&op=translate">Nghe trên Google Dịch</a>`;tell('Máy chưa có giọng Thái. Mở Google Dịch và nhấn loa bên tiếng Thái.')};if(!voice)return fallback();synth.cancel();let u=new SpeechSynthesisUtterance(word);u.lang='th-TH';u.voice=voice;u.rate=playbackRate();u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fallback()};synth.speak(u)}
window.speechSynthesis?.getVoices()
let cv=$('canvas'),ctx=cv.getContext('2d'),pen
function trace(){ctx.clearRect(0,0,620,620);ctx.fillStyle='#e4ddfa';ctx.font='370px t';ctx.textAlign='center';let word=writingCard?.trace||x.c.replace('–','ก'),m=ctx.measureText(word);if(m.width>530){ctx.font=(370*530/m.width)+'px t';m=ctx.measureText(word)}ctx.fillText(word,310,310+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,535);ctx.lineWidth=15;ctx.lineCap='round';ctx.strokeStyle='#714ddd'}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pen=e.pointerId;ctx.beginPath();cv.onpointermove(e)}
cv.onpointermove=e=>{if(e.pointerId!==pen)return;let r=cv.getBoundingClientRect();ctx.lineTo((e.clientX-r.left)*620/r.width,(e.clientY-r.top)*620/r.height);ctx.stroke()}
cv.onlostpointercapture=()=>pen=null
let deck,q,score,kind,answers,wrong
function shuffle(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function quiz(k){mode=2;kind=k;q=score=0;deck=shuffle([letters,vowels,saved(),wrong][k]).slice(0,10);wrong=[];render()}
function question(){
let a=deck[q];app.innerHTML=`<section class="panel quiz"><div class="filters">${['Phụ âm','Nguyên âm','Đã lưu'].map((s,i)=>`<button class="${kind===i?'on':''}" onclick="quiz(${i})">${s}</button>`).join('')}</div><div id="task"></div></section>`
if(!deck.length){task.innerHTML='Hãy lưu chữ trong bảng chữ cái trước khi ôn.';return}
if(!a){task.innerHTML=`<h2>Đúng ${score}/${deck.length} câu</h2><br>${wrong.length?'<button class="write" onclick="quiz(3)">Ôn lại câu sai</button><br>':''}<button class="primary full" onclick="quiz(${kind===3?0:kind})">Luyện tiếp</button>`;return}
let label=b=>b.k>3?b.w:b.r
answers=shuffle([a,...shuffle((a.k>3?vowels:letters).filter(b=>b!==a)).slice(0,3)])
task.innerHTML=`<p>Câu ${q+1}/${deck.length} · ${a.k>3?'Ví dụ nào dùng nguyên âm này?':'Tên chữ này là gì?'}</p><div class="big">${a.c.replace('–','ก')}</div><div class="answers">${answers.map((b,i)=>`<button onclick="answer(${i})">${label(b)}</button>`).join('')}</div><div id="result"></div>`}
function answer(i){let a=deck[q],ok=answers[i]===a;if(ok)score++;else wrong.push(a);activity();document.querySelectorAll('.answers button').forEach((b,j)=>{b.disabled=true;b.className=answers[j]===a?'good':i===j?'bad':''});result.innerHTML=`<p>${ok?'Chính xác!':'Đáp án đúng là'} ${a.r} · ${a.w} (${a.m})</p><br><button class="primary full" onclick="q++;question()">${q===deck.length-1?'Xem kết quả':'Câu tiếp theo'}</button>`}
