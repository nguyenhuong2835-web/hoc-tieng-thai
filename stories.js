// Original interactive beginner stories. Each scene reveals a new piece of the conversation.
const storyLine=(who,f,m,vi)=>({who,f,m,vi});
const otherLine=(f,m,vi)=>storyLine('B',f,m,vi);
const replyOption=(f,m,vi)=>({f,m,vi});
const replyStep=(n,lines,ask,options,ex)=>({n,lines,ask,options,ex,kind:'reply'});
const meaningStep=(n,lines,ask,options,ex)=>({n,lines,ask,options,ex,kind:'meaning'});
const storyCatalog=[
 {id:'cafe',title:'Ly trà buổi sáng',topic:'Gọi đồ uống',emoji:'☕',intro:'Bạn ghé một quán nhỏ trước giờ học. Hãy gọi món mình muốn, hỏi giá và cảm ơn nhân viên.',partner:'Nhân viên',ending:'Bạn có ly trà lạnh ít ngọt đúng ý và bắt đầu một buổi sáng thật dễ chịu.',steps:[
  replyStep('Nhân viên đón bạn ở quầy.',[otherLine('สวัสดีค่ะ รับอะไรดีคะ','สวัสดีครับ รับอะไรดีครับ','Xin chào, bạn muốn dùng gì ạ?')],'Bạn muốn gọi một ly trà lạnh.',[
   replyOption('ขอชาเย็นหนึ่งแก้วค่ะ','ขอชาเย็นหนึ่งแก้วครับ','Cho tôi một ly trà lạnh ạ.'),
   replyOption('ขอน้ำเปล่าหนึ่งแก้วค่ะ','ขอน้ำเปล่าหนึ่งแก้วครับ','Cho tôi một ly nước lọc ạ.'),
   replyOption('ขอกาแฟร้อนค่ะ','ขอกาแฟร้อนครับ','Cho tôi cà phê nóng ạ.')],'ชาเย็น là trà lạnh; หนึ่งแก้ว là một ly.'),
  replyStep('Người bán muốn biết độ ngọt bạn thích.',[otherLine('หวานปกติไหมคะ','หวานปกติไหมครับ','Bạn muốn độ ngọt bình thường không ạ?')],'Bạn muốn ít ngọt.',[
   replyOption('ขอหวานน้อยค่ะ','ขอหวานน้อยครับ','Cho tôi ít ngọt ạ.'),
   replyOption('ขอหวานมากค่ะ','ขอหวานมากครับ','Cho tôi thật ngọt ạ.'),
   replyOption('ขอน้ำแข็งเพิ่มค่ะ','ขอน้ำแข็งเพิ่มครับ','Cho tôi thêm đá ạ.')],'หวาน = ngọt, น้อย = ít.'),
  meaningStep('Nhân viên báo giá.',[otherLine('ทั้งหมดห้าสิบบาทค่ะ','ทั้งหมดห้าสิบบาทครับ','Tổng cộng 50 baht ạ.')],'Ly trà có giá bao nhiêu?',['50 baht','15 baht','100 baht'],'ห้าสิบ (ha sip) = năm mươi.'),
  replyStep('Bạn nhận ly trà.',[otherLine('นี่ค่ะ ชาเย็นของคุณ','นี่ครับ ชาเย็นของคุณ','Đây ạ, trà lạnh của bạn.')],'Bạn muốn cảm ơn nhân viên.',[
   replyOption('ขอบคุณค่ะ','ขอบคุณครับ','Cảm ơn ạ.'),
   replyOption('ขอโทษค่ะ','ขอโทษครับ','Xin lỗi ạ.'),
   replyOption('ไม่เอาค่ะ','ไม่เอาครับ','Tôi không lấy ạ.')],'ขอบคุณ nghĩa là cảm ơn.')
 ]},
 {id:'umbrella',title:'Chiếc ô bị nhầm',topic:'Đồ vật và màu sắc',emoji:'☂️',intro:'Trời vừa tạnh mưa. Khi rời quán, một người khách cầm nhầm chiếc ô của bạn.',partner:'Người khách',ending:'Hai người nhận ra ô của mình và vui vẻ đổi lại trước khi ra về.',steps:[
  replyStep('Người khách đưa chiếc ô xanh lên hỏi bạn.',[otherLine('ร่มอันนี้ของคุณไหมคะ','ร่มอันนี้ของคุณไหมครับ','Chiếc ô này có phải của bạn không ạ?')],'Chiếc ô của bạn màu tím, không phải chiếc này.',[
   replyOption('ไม่ใช่ค่ะ ร่มของฉันสีม่วง','ไม่ใช่ครับ ร่มของผมสีม่วง','Không ạ, ô của tôi màu tím.'),
   replyOption('ใช่ค่ะ ร่มของฉันสีฟ้า','ใช่ครับ ร่มของผมสีฟ้า','Đúng ạ, ô của tôi màu xanh da trời.'),
   replyOption('ฉันไม่มีร่มค่ะ','ผมไม่มีร่มครับ','Tôi không có ô ạ.')],'ร่ม = ô, สีม่วง = màu tím, ไม่ใช่ = không phải.'),
  meaningStep('Người khách nhìn quanh rồi chỉ về một chiếc ghế.',[otherLine('มีร่มสีม่วงอยู่บนเก้าอี้ค่ะ','มีร่มสีม่วงอยู่บนเก้าอี้ครับ','Có chiếc ô màu tím ở trên ghế ạ.')],'Chiếc ô màu tím ở đâu?',['Trên ghế','Dưới bàn','Bên ngoài cửa'],'บนเก้าอี้ = trên ghế.'),
  replyStep('Bạn đến gần và nhận ra chiếc ô của mình.',[otherLine('อันนั้นใช่ไหมคะ','อันนั้นใช่ไหมครับ','Có phải chiếc kia không ạ?')],'Bạn xác nhận đúng là ô của mình.',[
   replyOption('ใช่ค่ะ ขอบคุณค่ะ','ใช่ครับ ขอบคุณครับ','Đúng ạ, cảm ơn ạ.'),
   replyOption('ไม่ใช่ค่ะ','ไม่ใช่ครับ','Không phải ạ.'),
   replyOption('ไม่รู้ค่ะ','ไม่รู้ครับ','Tôi không biết ạ.')],'ใช่ xác nhận đúng; ไม่ใช่ phủ định.'),
  meaningStep('Người khách thở phào và mỉm cười.',[otherLine('ดีจัง เจอร่มแล้วค่ะ','ดีจัง เจอร่มแล้วครับ','Hay quá, đã tìm thấy ô rồi.')],'Cuối cùng điều gì đã xảy ra?',['Đã tìm được chiếc ô','Trời lại mưa','Chiếc ô bị hỏng'],'เจอ = gặp/tìm thấy; แล้ว diễn tả việc đã xảy ra.')
 ]},
 {id:'station',title:'Đường đến nhà ga',topic:'Hỏi đường',emoji:'🚆',intro:'Bạn cần tới ga tàu nhưng chưa biết đường. Hãy hỏi một người đi bộ gần đó.',partner:'Người đi đường',ending:'Bạn tìm được nhà ga và còn kịp chuyến tàu của mình.',steps:[
  replyStep('Bạn gặp một người đi đường.',[otherLine('มีอะไรให้ช่วยไหมคะ','มีอะไรให้ช่วยไหมครับ','Tôi có thể giúp gì không ạ?')],'Bạn muốn hỏi nhà ga ở đâu.',[
   replyOption('สถานีรถไฟอยู่ที่ไหนคะ','สถานีรถไฟอยู่ที่ไหนครับ','Ga tàu ở đâu ạ?'),
   replyOption('ห้องน้ำอยู่ที่ไหนคะ','ห้องน้ำอยู่ที่ไหนครับ','Nhà vệ sinh ở đâu ạ?'),
   replyOption('ราคาเท่าไหร่คะ','ราคาเท่าไหร่ครับ','Bao nhiêu tiền ạ?')],'สถานีรถไฟ = ga tàu; อยู่ที่ไหน = ở đâu.'),
  meaningStep('Người đó chỉ đường.',[otherLine('ตรงไปแล้วเลี้ยวขวาค่ะ','ตรงไปแล้วเลี้ยวขวาครับ','Đi thẳng rồi rẽ phải ạ.')],'Bạn cần đi thế nào?',['Đi thẳng rồi rẽ phải','Đi thẳng rồi rẽ trái','Quay lại'],'ตรงไป = đi thẳng; เลี้ยวขวา = rẽ phải.'),
  replyStep('Bạn chưa chắc mình có đủ thời gian.',[],'Bạn hỏi ga có xa không.',[
   replyOption('ไกลไหมคะ','ไกลไหมครับ','Có xa không ạ?'),
   replyOption('แพงไหมคะ','แพงไหมครับ','Có đắt không ạ?'),
   replyOption('อร่อยไหมคะ','อร่อยไหมครับ','Có ngon không ạ?')],'ไกล = xa; ไหม là trợ từ hỏi có/không.'),
  meaningStep('Người ấy trấn an bạn.',[otherLine('ไม่ไกลค่ะ เดินประมาณห้านาที','ไม่ไกลครับ เดินประมาณห้านาที','Không xa, đi bộ khoảng năm phút.')],'Mất khoảng bao lâu để đi bộ tới ga?',['5 phút','15 phút','50 phút'],'ห้านาที = năm phút.')
 ]},
 {id:'market',title:'Mua cam ở chợ',topic:'Mua sắm và số đếm',emoji:'🍊',intro:'Bạn muốn mua cam mang về cho gia đình. Người bán có cam tươi nhưng chưa ghi giá.',partner:'Người bán',ending:'Bạn mua đúng một ký cam và nhận túi trái cây ngon để mang về nhà.',steps:[
  replyStep('Người bán mời bạn xem trái cây.',[otherLine('วันนี้มีส้มหวานค่ะ','วันนี้มีส้มหวานครับ','Hôm nay có cam ngọt ạ.')],'Bạn hỏi cam giá bao nhiêu.',[
   replyOption('ส้มกิโลละเท่าไหร่คะ','ส้มกิโลละเท่าไหร่ครับ','Cam bao nhiêu tiền một ký ạ?'),
   replyOption('ส้มอยู่ที่ไหนคะ','ส้มอยู่ที่ไหนครับ','Cam ở đâu ạ?'),
   replyOption('คุณชื่ออะไรคะ','คุณชื่ออะไรครับ','Bạn tên gì ạ?')],'กิโลละ = mỗi ký; เท่าไหร่ = bao nhiêu.'),
  meaningStep('Người bán báo giá cho bạn.',[otherLine('กิโลละสี่สิบบาทค่ะ','กิโลละสี่สิบบาทครับ','40 baht một ký ạ.')],'Một ký cam giá bao nhiêu?',['40 baht','4 baht','14 baht'],'สี่สิบ = bốn mươi.'),
  replyStep('Bạn chỉ cần một ký.',[otherLine('เอากี่กิโลคะ','เอากี่กิโลครับ','Bạn lấy bao nhiêu ký ạ?')],'Chọn câu gọi đúng một ký cam.',[
   replyOption('เอาหนึ่งกิโลค่ะ','เอาหนึ่งกิโลครับ','Tôi lấy một ký ạ.'),
   replyOption('เอาสองกิโลค่ะ','เอาสองกิโลครับ','Tôi lấy hai ký ạ.'),
   replyOption('ไม่เอาค่ะ','ไม่เอาครับ','Tôi không lấy ạ.')],'หนึ่ง = một, กิโล = ký.'),
  replyStep('Người bán đưa túi cam cho bạn.',[otherLine('นี่ค่ะ ส้มหนึ่งกิโล','นี่ครับ ส้มหนึ่งกิโล','Đây ạ, một ký cam.')],'Bạn nhận hàng và cảm ơn.',[
   replyOption('ขอบคุณค่ะ','ขอบคุณครับ','Cảm ơn ạ.'),
   replyOption('ไม่รู้ค่ะ','ไม่รู้ครับ','Tôi không biết ạ.'),
   replyOption('พรุ่งนี้ค่ะ','พรุ่งนี้ครับ','Ngày mai ạ.')],'ขอบคุณ là lời cảm ơn lịch sự.')
 ]},
 {id:'library',title:'Hẹn ở thư viện',topic:'Thời gian và địa điểm',emoji:'📚',intro:'Bạn và một người bạn học muốn cùng ôn tiếng Thái vào ngày mai. Hai người nhắn tin để hẹn giờ.',partner:'Bạn học',casual:true,ending:'Hai bạn đã thống nhất gặp nhau lúc hai giờ chiều tại thư viện và cùng học tiếng Thái.',steps:[
  replyStep('Bạn học gửi một tin nhắn.',[otherLine('พรุ่งนี้ว่างไหม','พรุ่งนี้ว่างไหม','Ngày mai rảnh không?')],'Bạn rảnh và muốn học cùng.',[
   replyOption('ว่าง ไปเรียนด้วยกันไหม','ว่าง ไปเรียนด้วยกันไหม','Rảnh, đi học cùng nhau không?'),
   replyOption('ไม่ว่าง','ไม่ว่าง','Không rảnh.'),
   replyOption('วันนี้ฝนตก','วันนี้ฝนตก','Hôm nay trời mưa.')],'ว่าง = rảnh; ด้วยกัน = cùng nhau.'),
  meaningStep('Bạn ấy đề xuất một địa điểm.',[otherLine('เจอกันที่ห้องสมุดนะ','เจอกันที่ห้องสมุดนะ','Gặp nhau ở thư viện nhé.')],'Hai bạn sẽ gặp ở đâu?',['Thư viện','Nhà hàng','Nhà ga'],'ห้องสมุด = thư viện.'),
  replyStep('Bạn muốn biết thời gian hẹn.',[],'Bạn hỏi mấy giờ gặp nhau.',[
   replyOption('เจอกันกี่โมง','เจอกันกี่โมง','Gặp nhau lúc mấy giờ?'),
   replyOption('อยู่ที่ไหน','อยู่ที่ไหน','Ở đâu?'),
   replyOption('ราคาเท่าไหร่','ราคาเท่าไหร่','Bao nhiêu tiền?')],'กี่โมง dùng để hỏi mấy giờ.'),
  meaningStep('Bạn học trả lời.',[otherLine('เจอกันบ่ายสองโมงนะ','เจอกันบ่ายสองโมงนะ','Gặp nhau lúc hai giờ chiều nhé.')],'Cuộc hẹn diễn ra lúc nào?',['2 giờ chiều','2 giờ sáng','12 giờ trưa'],'บ่ายสองโมง = hai giờ chiều.')
 ]},
 {id:'phone',title:'Điện thoại để quên',topic:'Nhờ giúp đỡ',emoji:'📱',intro:'Bạn quay lại sảnh khách sạn vì không thấy điện thoại. Nhân viên lễ tân hỏi chuyện.',partner:'Lễ tân',ending:'Nhân viên tìm thấy đúng chiếc điện thoại trên bàn. Bạn nhận lại đồ và yên tâm ra ngoài.',steps:[
  replyStep('Nhân viên nhận thấy bạn đang lo lắng.',[otherLine('ให้ช่วยอะไรไหมคะ','ให้ช่วยอะไรไหมครับ','Bạn cần giúp gì không ạ?')],'Bạn nói mình không tìm thấy điện thoại.',[
   replyOption('หาโทรศัพท์ไม่เจอค่ะ','หาโทรศัพท์ไม่เจอครับ','Tôi không tìm thấy điện thoại ạ.'),
   replyOption('หิวข้าวค่ะ','หิวข้าวครับ','Tôi đói ạ.'),
   replyOption('ขอห้องพักค่ะ','ขอห้องพักครับ','Tôi muốn một phòng ạ.')],'โทรศัพท์ = điện thoại; หา…ไม่เจอ = tìm không thấy.'),
  replyStep('Nhân viên hỏi đặc điểm của điện thoại.',[otherLine('โทรศัพท์สีอะไรคะ','โทรศัพท์สีอะไรครับ','Điện thoại màu gì ạ?')],'Điện thoại của bạn có màu đen.',[
   replyOption('สีดำค่ะ','สีดำครับ','Màu đen ạ.'),
   replyOption('สีขาวค่ะ','สีขาวครับ','Màu trắng ạ.'),
   replyOption('สีแดงค่ะ','สีแดงครับ','Màu đỏ ạ.')],'สีดำ = màu đen.'),
  meaningStep('Nhân viên đi kiểm tra rồi quay lại.',[otherLine('มีโทรศัพท์สีดำอยู่บนโต๊ะค่ะ','มีโทรศัพท์สีดำอยู่บนโต๊ะครับ','Có một chiếc điện thoại màu đen ở trên bàn ạ.')],'Điện thoại màu đen ở đâu?',['Trên bàn','Dưới giường','Trong túi'],'บนโต๊ะ = trên bàn.'),
  replyStep('Nhân viên đưa điện thoại cho bạn kiểm tra.',[otherLine('เครื่องนี้ใช่ไหมคะ','เครื่องนี้ใช่ไหมครับ','Có phải chiếc này không ạ?')],'Đúng là điện thoại của bạn. Hãy xác nhận và cảm ơn.',[
   replyOption('ใช่ค่ะ ขอบคุณมากค่ะ','ใช่ครับ ขอบคุณมากครับ','Đúng ạ, cảm ơn rất nhiều ạ.'),
   replyOption('ไม่ใช่ค่ะ','ไม่ใช่ครับ','Không phải ạ.'),
   replyOption('ไม่เป็นไรค่ะ','ไม่เป็นไรครับ','Không sao ạ.')],'ขอบคุณมาก = cảm ơn rất nhiều.')
 ]}
];
db.storyRuns??={};db.storyDone??={};
let dialogPage='samples',storyId=null;
const currentStory=()=>storyCatalog.find(s=>s.id===storyId);
function storyCount(){return Object.keys(db.storyDone).filter(id=>storyCatalog.some(s=>s.id===id)).length}
function storyRoleStyle(who,story){if(story.casual)return 'casual';return speechStyle==='male'?(who==='A'?'male':'female'):(who==='A'?'female':'male')}
function storyThai(item,who,story){return storyRoleStyle(who,story)==='male'?item.m:item.f}
function storyRun(story){
 let r=db.storyRuns[story.id];
 if(!r||!Array.isArray(r.scenes)||r.scenes.length!==story.steps.length){
  r=db.storyRuns[story.id]={index:0,scenes:story.steps.map(step=>({order:shuffle(step.options.map((_,i)=>i)),wrong:[],solved:false})),finished:false};save();
 }
 return r;
}
function dialogSwitch(){return '<div class="dialog-switch"><button class="'+(dialogPage==='samples'?'on':'')+'" onclick="setDialogPage(\'samples\')">Hội thoại mẫu</button><button class="'+(dialogPage==='stories'?'on':'')+'" onclick="setDialogPage(\'stories\')">Câu chuyện tương tác</button></div>'}
function setDialogPage(value){dialogPage=value;storyId=null;window.speechSynthesis?.cancel();dialogView()}
function openStories(){dialogPage='stories';storyId=null;openComm('dialog');focusLesson()}
function beginStory(id){if(!storyCatalog.some(s=>s.id===id))return;storyId=id;storyView();$('#storyMain')?.scrollIntoView({block:'start'})}
function storyBack(){window.speechSynthesis?.cancel();storyId=null;storyView()}
function restartStory(){let story=currentStory();if(!story)return;window.speechSynthesis?.cancel();delete db.storyRuns[story.id];save();storyView()}
function storyBubble(line,story){
 const role=storyRoleStyle(line.who,story),th=storyThai(line,line.who,story),you=line.who==='A';
 return '<article class="story-bubble '+(you?'you':'them')+'"><div class="story-avatar">'+(you?'A':story.emoji)+'</div><div class="story-message"><div class="story-speaker">'+(you?'Bạn':story.partner)+(role==='casual'?' · thân mật':' · '+styleLabel(role))+'</div><strong lang="th">'+esc(th)+'</strong><div class="story-audio">'+audioBtn(th)+savedWordButton(th,line.vi)+'</div><details><summary>Xem nghĩa</summary><p>'+esc(line.vi)+'</p></details></div></article>';
}
function storyHistory(story,r){
 let chunks=[];
 for(let i=0;i<=Math.min(r.index,story.steps.length-1);i++){
  const step=story.steps[i],state=r.scenes[i];
  chunks.push('<div class="story-scene '+(i===r.index?'current-scene':'')+'"><p class="story-narration">'+esc(step.n)+'</p>'+step.lines.map(l=>storyBubble(l,story)).join(''));
  if(state.solved&&step.kind==='reply'){const opt=step.options[0];chunks.push(storyBubble(storyLine('A',opt.f,opt.m,opt.vi),story))}
  chunks.push('</div>');
 }
 return chunks.join('');
}
function storyPicker(){
 $('#commBody').innerHTML=dialogSwitch()+'<section class="story-list"><div class="row story-list-head"><div><h3>Học qua câu chuyện</h3><p class="muted">Đọc, nghe và tự chọn lời đáp để câu chuyện tiếp diễn.</p></div><span class="story-count">'+storyCount()+'/'+storyCatalog.length+' câu chuyện đã hoàn thành</span></div><div class="story-grid">'+storyCatalog.map(story=>{
  let run=db.storyRuns[story.id],finished=!!db.storyDone[story.id],partial=run&&!run.finished?run.scenes.filter(x=>x.solved).length:0;
  return '<button class="story-card" onclick="beginStory(\''+story.id+'\')"><div class="story-cover"><span class="story-art">'+story.emoji+'</span><span class="story-category">'+story.topic+'</span></div><div class="story-card-body"><h3>'+story.title+'</h3><p>'+story.intro+'</p><div class="row"><span class="muted">'+story.steps.length+' thử thách</span><b>'+(partial?'Tiếp tục '+partial+'/'+story.steps.length:finished?'✓ Đã hoàn thành · Ôn lại':'Bắt đầu')+'</b></div></div></button>'
 }).join('')+'</div></section>';
}
function storyView(){
 if(!storyId){storyPicker();return}
 let story=currentStory(),r=storyRun(story);
 if(r.finished){
 let score=r.scenes.filter(s=>s.solved&&!s.wrong.length).length;
 $('#commBody').innerHTML=dialogSwitch()+'<section id="storyMain" class="panel story-completion"><span class="story-complete-icon">✓</span><h2>Hoàn thành câu chuyện!</h2><h3>'+story.title+'</h3><p>'+story.ending+'</p><div class="story-score"><strong>'+score+'/'+story.steps.length+'</strong><span>Đúng ngay lần đầu</span></div><p class="muted">Có thể ôn lại câu chuyện bất cứ lúc nào.</p><div class="actions"><button class="primary" onclick="storyBack()">Chọn câu chuyện khác</button><button class="on" onclick="restartStory()">Luyện lại câu chuyện</button></div></section>';return;
 }
 const step=story.steps[r.index],answer=r.scenes[r.index],solvedCount=r.scenes.filter(s=>s.solved).length;
 const options=answer.order.map(i=>{
  const opt=step.options[i],txt=step.kind==='reply'?storyThai(opt,'A',story):opt,wrong=answer.wrong.includes(i);
  return '<button class="story-option '+(answer.solved&&i===0?'good':wrong?'bad':'')+'" '+(answer.solved||wrong?'disabled':'')+' onclick="answerStory('+i+')" '+(step.kind==='reply'?'lang="th"':'')+'><span>'+esc(txt)+'</span></button>'
 }).join('');
 const feedback=answer.solved?'<div class="feedback good" role="status"><b>Chính xác!</b><p>'+esc(step.ex)+'</p></div><button class="primary full story-next" onclick="nextStory()">'+(r.index===story.steps.length-1?'Hoàn thành câu chuyện':'Tiếp tục câu chuyện')+'</button>':answer.wrong.length?'<div class="feedback bad" role="status">Chưa đúng, đọc lại hoặc nghe câu thoại rồi thử đáp án khác nhé.</div>':'';
 $('#commBody').innerHTML=dialogSwitch()+'<section class="story-reader" id="storyMain"><div class="story-header"><button class="on" onclick="storyBack()">Danh sách câu chuyện</button><div><h3>'+story.title+'</h3><p class="muted">'+story.topic+(story.casual?' · Nói thân mật':' · Bạn dùng cách nói '+styleLabel(storyRoleStyle('A',story)))+'</p></div><b class="purple">'+(r.index+1)+'/'+story.steps.length+'</b></div><progress max="'+story.steps.length+'" value="'+solvedCount+'" aria-label="Tiến độ câu chuyện"></progress><div class="story-intro"><span>'+story.emoji+'</span><p>'+story.intro+'</p></div><section class="story-transcript" aria-label="Nội dung câu chuyện">'+storyHistory(story,r)+'</section><section class="story-challenge" id="storyChallenge"><span class="muted">'+(step.kind==='reply'?'Chọn lời đáp phù hợp':'Kiểm tra nghe hiểu')+'</span><h3>'+esc(step.ask)+'</h3><div class="story-options">'+options+'</div>'+feedback+'</section><div class="story-footer"><button onclick="restartStory()">Làm lại từ đầu</button><button onclick="storyBack()">Để sau</button></div></section>';
}
function answerStory(option){
 let story=currentStory(),r=storyRun(story),step=story.steps[r.index],s=r.scenes[r.index];if(s.solved||s.wrong.includes(option)||!step.options[option])return;
 if(option===0){s.solved=true;activity()}else{s.wrong.push(option);save()}
 storyView();
 if(option===0&&step.kind==='reply'){const text=storyThai(step.options[0],'A',story);say(text,null)}
 $('#storyChallenge')?.scrollIntoView({block:'nearest'});
}
function nextStory(){
 const story=currentStory(),r=storyRun(story);if(!r.scenes[r.index].solved)return;
 window.speechSynthesis?.cancel();
 if(r.index===story.steps.length-1){r.finished=true;const score=r.scenes.filter(s=>s.solved&&!s.wrong.length).length;db.storyDone[story.id]={best:Math.max(db.storyDone[story.id]?.best||0,score),completed:Date.now()};activity()}else r.index++;
 save();storyView();if(r.finished)$('#storyMain')?.scrollIntoView({block:'start'});else $('.current-scene')?.scrollIntoView({block:'center'});
}
