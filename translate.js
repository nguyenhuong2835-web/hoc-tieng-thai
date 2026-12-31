const lex=[...topics.flatMap(a=>a.words.map(w=>[w.word,w.vi])),...examples,...course.flatMap(d=>d.words.filter(a=>!a[2].includes('âm luyện')).map(a=>[a[0],a[2]])),...letters.filter(a=>!'ฃฅ'.includes(a.c)).map(a=>[a.w,a.m]),
['สวัสดี','Xin chào'],['สวัสดีค่ะ','Xin chào ạ'],['ขอบคุณ','Cảm ơn'],['ขอบคุณมาก','Cảm ơn rất nhiều'],['ขอโทษ','Xin lỗi'],['ไม่เป็นไร','Không sao'],['สบายดีไหม','Bạn khỏe không?'],['คุณชื่ออะไร','Bạn tên gì?'],['ฉันรักคุณ','Tôi yêu bạn'],['ฉันคิดถึงคุณ','Tôi nhớ bạn'],['ฉันกำลังเรียนภาษาไทย','Tôi đang học tiếng Thái'],['ห้องน้ำอยู่ที่ไหน','Nhà vệ sinh ở đâu?'],['ราคาเท่าไหร่','Bao nhiêu tiền?'],['ฉันหิว','Tôi đói'],['ฉันชอบกินข้าว','Tôi thích ăn cơm'],['ฉันไปโรงเรียน','Tôi đi học'],['ฉัน','Tôi'],['คุณ','Bạn'],['ภาษาไทย','Tiếng Thái'],['ภาษาเวียดนาม','Tiếng Việt'],['ประเทศไทย','Thái Lan'],['เวียดนาม','Việt Nam']]
let lang='vi',sourceText='',resultText='',sourceLabel='',requestId=0
const other=()=>lang==='vi'?'th':'vi',languageName=l=>l==='vi'?'Tiếng Việt':'Tiếng Thái'
const norm=t=>t.normalize('NFC').toLowerCase().replace(/[.,!?…]+$/g,'').trim().replace(/\s+/g,' ')
function localMatch(){
let index=lang==='vi'?1:0,term=norm(sourceText)
return term?[...new Set(lex.filter(a=>norm(a[index])===term||(index&&a[1].split(', ').some(k=>norm(k)===term))).map(a=>a[1-index]))].join(' / '):''}
function translateView(){
app.innerHTML=`<section class="translate"><div class="row"><h2>Dịch Thái – Việt</h2><button class="on" onclick="switchLanguage()" aria-label="Đổi chiều dịch">⇄ Đổi chiều</button></div><div class="duo"><div class="panel"><div class="row"><b>${languageName(lang)}</b><button onclick="$('#original').value='';translateInput();$('#original').focus()">Xóa</button></div><textarea id="original" lang="${lang}" aria-label="Văn bản cần dịch" placeholder="Nhập từ hoặc câu…" rows="5" maxlength="500" oninput="translateInput()"></textarea><div class="row"><button onclick="readAloud(false)">${icon(5)} Nghe</button><small id="number"></small></div></div>
<div class="panel output"><div class="row"><b>${languageName(other())}</b><button onclick="copyTranslation()">Sao chép</button></div><div id="resultText" lang="${other()}" role="status"></div><div class="row"><button onclick="readAloud(true)">${icon(5)} Nghe</button><small id="originLabel"></small></div></div></div>
<div class="row translateActions"><button class="primary" id="translateNow" onclick="onlineTranslate()">Dịch</button><a id="externalTranslate" target="_blank" rel="noopener noreferrer">Mở Google Dịch</a></div>
<p class="muted">Từ có sẵn được tra ngay trên máy. Với câu khác, bấm Dịch để gửi nội dung tới MyMemory. Tránh nhập thông tin riêng tư. Bản dịch máy có thể sai.</p>
<h3>Thử dịch nhanh</h3><div class="choices">${[0,30,300,301,348,349].map(j=>`<button onclick="quickTranslate(${j})">${lex[j][lang==='vi'?1:0]}</button>`).join('')}</div></section>`
$('#original').value=sourceText;updateTranslation()
}
function updateTranslation(){
$('#number').textContent=sourceText.length+'/500'
$('#resultText').textContent=resultText||'Bản dịch'
$('#resultText').className=resultText?'':'empty'
$('#originLabel').textContent=sourceLabel
$('#externalTranslate').href='https://translate.google.com/?sl='+lang+'&tl='+other()+'&text='+encodeURIComponent(sourceText)+'&op=translate'
$('#translateNow').disabled=!sourceText.trim()
}
function quickTranslate(index){$('#original').value=lex[index][lang==='vi'?1:0];translateInput()}
function translateInput(){
requestId++;sourceText=$('#original').value;resultText=localMatch();sourceLabel=resultText?'Từ điển SabaiThai':'';updateTranslation()
}
function switchLanguage(){
requestId++;lang=other();[sourceText,resultText]=[resultText,sourceText]
if(!sourceText){sourceText=resultText;resultText=localMatch()}
sourceLabel=resultText?'Đã đổi chiều':'';translateView()
}
async function onlineTranslate(){
let q=sourceText.trim(),id=++requestId,target=other()
if(!q)return
if(localMatch()){resultText=localMatch();sourceLabel='Từ điển SabaiThai';updateTranslation();return}
resultText='';sourceLabel='Đang dịch…';updateTranslation();$('#translateNow').disabled=true
try{
let chunks=[],part=''
for(let unit of q.split(/(?<=[.!?\n ])|(?=\n)/u)){
if(new TextEncoder().encode(part+unit).length>490){if(part.trim())chunks.push(part);part=''}
for(let c of unit){if(new TextEncoder().encode(part+c).length>490){chunks.push(part);part=''}part+=c}}
if(part.trim())chunks.push(part)
let translated=[]
for(let chunk of chunks){
if(id!==requestId)return
let res=await fetch('https://api.mymemory.translated.net/get?'+new URLSearchParams({q:chunk.trim(),langpair:lang+'|'+target}),{signal:AbortSignal.timeout(10000),referrerPolicy:'no-referrer'})
let data=await res.json(),txt=data.responseData?.translatedText
if(!res.ok||Number(data.responseStatus)!==200||!txt||data.quotaFinished||/^MYMEMORY WARNING/i.test(txt))throw Error()
translated.push(txt)}
if(id!==requestId)return
resultText=translated.join(' ');sourceLabel='MyMemory'
}catch{if(id!==requestId)return;sourceLabel='Chưa dịch được. Thử lại hoặc mở Google Dịch.'}
if(mode===5)updateTranslation()
}
async function copyTranslation(){if(!resultText)return tell('Chưa có bản dịch.');try{await navigator.clipboard.writeText(resultText);tell('Đã sao chép bản dịch.')}catch{let r=document.createRange();r.selectNodeContents($('#resultText'));let sel=getSelection();sel.removeAllRanges();sel.addRange(r);tell('Nhấn Ctrl+C để sao chép phần đã chọn.')}}
function readAloud(out){
let text=out?resultText:sourceText,code=out?other():lang
if(!text)return tell('Chưa có nội dung để nghe.')
let synth=window.speechSynthesis,voice=synth?.getVoices().find(v=>v.lang.toLowerCase().startsWith(code))
if(!voice)return tell('Máy chưa có giọng đọc này. Em có thể nghe trên Google Dịch.')
synth.cancel();let u=new SpeechSynthesisUtterance(text);u.voice=voice;u.lang=voice.lang;u.rate=.85;synth.speak(u)}
