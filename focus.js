const initialSounds=[
['ก','k','Gần “c” trong “ca”. Chặn hơi ở cuống lưỡi, không bật mạnh.'],
['ขฃคฅฆ','kʰ','Đọc k rồi bật hơi ra. Đặt tay trước miệng để cảm nhận.'],
['ง','ŋ','Như “ng” trong “ngà”. Để hơi đi qua mũi.'],
['จ','tɕ','Gần “ch” trong “cha”. Không bật luồng hơi mạnh.'],
['ฉชฌ','tɕʰ','Gần “ch”, bật hơi rõ hơn จ.'],
['ซศษส','s','Gần “x” trong “xa”. Để hơi lướt qua kẽ răng.'],
['ญย','j','Gần âm y trong “yêu”. Lướt nhanh sang nguyên âm.'],
['ฎด','d','Gần “đ” trong “đi”. Đầu lưỡi chạm lợi trên.'],
['ฏต','t','Gần “t” trong “ta”. Không bật hơi mạnh.'],
['ฐฑฒถทธ','tʰ','Gần “th” trong “tha”. Bật hơi sau khi nhả lưỡi.'],
['ณน','n','Gần “n” trong “na”. Hơi đi qua mũi.'],
['บ','b','Gần “b” trong “ba”. Khép hai môi rồi mở ra.'],
['ป','p','Khép môi rồi nhả nhẹ, không bật hơi mạnh như พ.'],
['ผพภ','pʰ','Khép môi rồi bật hơi. Tránh đọc thành “ph” tiếng Việt.'],
['ฝฟ','f','Gần “ph” trong “phố”. Răng trên chạm nhẹ môi dưới.'],
['ม','m','Như “m” trong “mẹ”. Khép môi và ngân qua mũi.'],
['ร','r','Đặt đầu lưỡi gần lợi trên, rung hoặc chạm nhẹ.'],
['ลฬ','l','Gần “l” trong “lá”. Để hơi đi hai bên lưỡi.'],
['ว','w','Tròn môi như khi bắt đầu đọc “oa”, rồi lướt sang âm sau.'],
['หฮ','h','Gần “h” trong “hoa”. Thở nhẹ qua miệng.'],
['อ','ʔ','Khép nhẹ thanh môn rồi mở ra. Khi ghép อา, đọc thẳng âm a dài.']]
const finalSounds={ก:['k','Khép cuống lưỡi như âm c cuối trong “bác”.'],ด:['t','Chặn đầu lưỡi như âm t cuối trong “hát”.'],บ:['p','Khép môi như âm p cuối trong “đáp”.'],ง:['ŋ','Ngân âm ng cuối như trong “sang”.'],น:['n','Đặt đầu lưỡi lên lợi như âm n cuối trong “an”.'],ม:['m','Khép môi, ngân âm m cuối như trong “nam”.'],ย:['j','Lướt về i như khi kết thúc “ai”.'],ว:['w','Tròn môi, lướt về u như khi kết thúc “ao”.']}
const vowelFocus=[
['–ะ','a','Mở miệng, đọc a ngắn và ngắt gọn.','อะ'],
['–า','aa','Giữ âm a dài hơn –ะ. Viết bên phải chữ đầu.','อา'],
['–ิ','i','Môi hơi mở ngang. Đọc i ngắn.','อิ'],
['–ี','ii','Kéo dài âm i. Chú ý nét đứng nhỏ bên phải dấu.','อี'],
['–ุ','u','Tròn môi, đọc u ngắn. Dấu nằm bên dưới.','อุ'],
['–ู','uu','Tròn môi và giữ âm u dài. Dấu nằm bên dưới.','อู'],
['เ–','ee','Đọc ê dài. Viết เ trước phụ âm.','เอ'],
['แ–','ɛɛ','Đọc e dài, mở miệng rộng hơn ê.','แอ'],
['เ–อ','əə','Đọc ơ dài, giữ môi tự nhiên.','เออ'],
['เ–ีย','ia','Lướt từ i sang a trong một nhịp.','เอีย'],
['เ–ือ','ɯa','Lướt từ ư sang a trong một nhịp.','เอือ'],
['–ัว','ua','Tròn môi đọc u rồi mở dần sang a.','อัว']]
const spokenNames=['กอ','ขอ','ขอ','คอ','คอ','คอ','งอ','จอ','ฉอ','ชอ','ซอ','ชอ','ยอ','ดอ','ตอ','ถอ','ทอ','ทอ','นอ','ดอ','ตอ','ถอ','ทอ','ทอ','นอ','บอ','ปอ','ผอ','ฝอ','พอ','ฟอ','พอ','มอ','ยอ','รอ','ลอ','วอ','สอ','สอ','สอ','หอ','ลอ','ออ','ฮอ']
const mainFocus=['กอจ','ดตบปฎฏ','','ขฃฉฐถผฝศษสห','คฅฆชซฌฑฒทธพฟภฮ','งญณนมยรลวฬ','กดบงนมยว','กดสค','กปจ','มหนผ','','หอย','ขสต','กรลวปท','','รส','','วฉปต','','กถภขชบป','มพฉปซขห']
const special={
7:[['–ั–','a','Dạng ngắn của –ะ trước âm cuối. Nghe trong กัน.','กัน'],['เ–็–','e','Đọc ê ngắn trước âm cuối. Nghe trong เด็ก.','เด็ก'],['–ว–','ua','Dạng rút gọn của –ัว. Nghe trong สวน.','สวน']],
10:[['กา','kaa','Thanh ngang, giữ đều.','กา'],['ก่า','kàa','Thanh thấp, hạ nhẹ.','ก่า'],['ก้า','kâa','Thanh xuống, bắt đầu cao rồi hạ.','ก้า'],['ก๊า','káa','Thanh cao, hướng lên ở cuối.','ก๊า'],['ก๋า','kǎa','Thanh lên, hạ rồi nâng giọng.','ก๋า']],
14:[['ๆ','mai yamok','Lặp lại phần đứng trước. Nghe tên dấu.','ไม้ยมก'],['ฯ','paiyan noi','Báo hiệu viết tắt. Nghe tên dấu.','ไปยาลน้อย'],['◌์','thanthakhat','Báo chữ câm. Tập viết dấu trên ก.','ทัณฑฆาต','ก์'],['◌็','mai taikhu','Thường chỉ nguyên âm ngắn. Tập trên ก.','ไม้ไต่คู้','ก็']],
16:[['ฤ','rɯ́','Thường đọc gần “rư” ngắn, có thể đổi theo từ.','รึ'],['ฤๅ','rɯɯ','Kéo dài âm ư, không tròn môi.','รือ']],
18:[['ใ–','ai','Viết bên trái. Đầu nét uốn vào trong. Tập với ใจ.','ไอ','ใจ'],['ไ–','ai','Cũng đọc ai. Nét trên vươn cao. Tập với ไป.','ไอ','ไป']]}
function material(i){
let items=[...mainFocus[i]].map(c=>{
let a=letters.find(z=>z.c===c),[,sound,hint]=initialSounds.find(row=>row[0].includes(c))
let [ipa,tip]=i===6?finalSounds[c]:[sound,hint]
let audio=spokenNames[letters.indexOf(a)]+' '+a.w
return {glyph:c,caption:a.r,sub:audio,tip:'Âm '+(i===6?'cuối':'đầu')+' /'+ipa+'/ · '+tip+(c==='ฑ'?' Một số từ đọc /d/.':'')+('ฅฃ'.includes(c)?' Chữ cổ, ít dùng.':''),audio,trace:c,label:'Nghe tên',tag:i===6?'Âm cuối':'Nhóm '+groups[a.k].toLowerCase()}
})
let vs=({0:[1],1:[6,7,8],2:[0,1,2,3,4,5],3:[1,3,5],5:[9,10,11]})[i]||[]
for(let [g,r,tip,a,t] of [...vs.map(n=>vowelFocus[n]),...(special[i]||[])]){
let vowel=g.includes('–'),sample=t||a
items.push({glyph:i===18?g[0]:vowel?sample:g,caption:r,sub:vowel?g:'',tip,audio:i===18?'ไอ':a,trace:t||(vowel?sample:g),label:'Nghe',tag:vowel?'Nguyên âm':i===10?'Thanh điệu':i===14?'Ký hiệu':'Chữ đặc biệt'})
}
return items}
// Derive alphabet coverage from the actual taught cards, not from every character in example words.
function alphabetKeysForDay(day){
 const keys=material(day).map(card=>card.tag==='Nguyên âm'?card.sub:card.glyph);
 // Day 8 explicitly teaches these full vowel patterns and their altered/hidden forms.
 if(day===7)keys.push('–ะ','เ–ะ','–ัว','โ–ะ');
 const valid=new Set(letters.concat(vowels).map(a=>a.c));
 return keys.filter(key=>valid.has(key));
}
function recordAlphabetLesson(day){
 const studied=db.alphabetStudiedDays??=[];
 if(!studied.includes(day))studied.push(day);
}
function alphabetLearned(){
 const studied=new Set([...db.completed,...(db.alphabetStudiedDays||[])]);
 for(const [day,session] of Object.entries(db.dailySessions||{})){
  if(session?.schema===2&&session.step>=2)studied.add(Number(day));
 }
 const learned=new Set(db.known);
 for(const day of studied){
  if(Number.isInteger(day)&&day>=0&&day<mainFocus.length){
   for(const key of alphabetKeysForDay(day))learned.add(key);
  }
 }
 return learned;
}
let studyCards=[],writingCard=null
function studyStart(i){
studyCards=material(i)
let split=studyCards.findIndex(a=>a.tag==='Nguyên âm')
const card=(a,j)=>`<article class="letterCard"><small>${a.tag}</small><div class="glyph" lang="th">${a.glyph}</div><b>${a.caption}</b>${a.sub?'<div class="thaiName" lang="th">'+a.sub+'</div>':''}<p>${a.tip}</p><div class="practiceBtns"><button class="primary" aria-label="${a.label} ${a.glyph}" onclick="say(studyCards[${j}].audio,this)">${icon(5)}${a.label}</button><button class="on" aria-label="Tập viết ${a.glyph}" onclick="writeMain(${j})">${icon(6)}Tập viết</button></div></article>`
const grid=(a,k)=>'<div class="focusGrid">'+a.map((v,j)=>card(v,j+k)).join('')+'</div>'
return '<h3 class="step">1 · Nghe và tập viết từng '+(i===14?'ký hiệu':i===10?'thanh':'chữ')+'</h3>'+grid(split>0?studyCards.slice(0,split):studyCards,0)+(split>=0?'<p class="muted">Dấu – chỉ vị trí phụ âm. Chữ mẫu giúp em thấy vị trí nguyên âm khi viết.</p>':'')+(split>0?grid(studyCards.slice(split),split):'')
}
function writeMain(j){
writingCard=studyCards[j]
$('#pad h3').textContent='Tập viết '+writingCard.trace+' · '+writingCard.caption
$('#repeatSound').hidden=false
pad.showModal();trace()
}
pad.addEventListener('close',()=>{writingCard=null;$('#pad h3').textContent='Tập viết';$('#repeatSound').hidden=true})
