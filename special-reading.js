// Supplemental reading patterns and lexical exceptions; not irregular verb conjugation.
const readingGroups=[
 {title:'Phụ âm kép giả',tip:'Một số cụm phụ âm chỉ đọc một âm đầu. Nhiều từ có ทร đọc như s, nhưng không phải mọi từ đều vậy.',day:13},
 {title:'Chữ câm',tip:'Dấu ์ thường cho biết chữ hoặc cụm chữ không được đọc. Đọc phần còn lại theo quy tắc âm cuối.',day:14},
 {title:'Âm cuối đặc biệt',tip:'Một số từ giữ chính tả của từ gốc nhưng không đọc hết các chữ hoặc nguyên âm cuối. Học cả từ.',day:15},
 {title:'Âm đệm và รร',tip:'Có từ thêm âm a nhẹ vào giữa phụ âm; รร thường ghi âm a hoặc an. Đây là các mẫu đọc, không phải mọi từ đều là ngoại lệ.',day:12},
 {title:'Chữ ฤ',tip:'ฤ có thể biểu thị các âm khác nhau tùy từng từ; không thể dùng một cách đọc cho tất cả.',day:16},
 {title:'Một chữ, hai cách đọc',tip:'Từ viết giống nhau có thể đọc khác tùy nghĩa. Xác định từ trong ngữ cảnh trước khi đọc.',day:15}
];
const specialWords=[
 [0,'จริง','จิง','ciŋ','thật, thực sự','ร không được đọc riêng trong cụm จร.','จะ-ริง'],
 [0,'สร้าง','ส้าง','sâaŋ','xây dựng','Cụm สร chỉ phát âm s.','สะ-ร้าง'],
 [0,'เสร็จ','เส็ด','sèt','xong, hoàn thành','ร câm; จ cuối đọc t khép.','สะ-เหร็ด'],
 [0,'ทราย','ซาย','saai','cát','ทร ở đây phát âm s, không phải thr.','ทะ-ราย'],
 [0,'ทราบ','ซาบ','sâap','biết (lịch sự)','ทร đọc s, บ cuối khép p.','ทะ-ราบ'],
 [0,'ทรัพย์','ซับ','sáp','tài sản','ทร đọc s; ย์ câm, พ cuối khép p.','ทะ-รับ'],
 [1,'จันทร์','จัน','can','mặt trăng; thứ Hai (trong วันจันทร์)','Không đọc ทร์.','จัน-ทะ-รอ'],
 [1,'ศุกร์','สุก','sùk','thứ Sáu (trong วันศุกร์)','ร์ câm, ก cuối khép k.','สุก-รอ'],
 [1,'เสาร์','เสา','sǎo','thứ Bảy','ร์ câm; vần เ–า kết thúc bằng âm lướt w.','เสา-รอ'],
 [1,'อาทิตย์','อา-ทิด','aa-thít','mặt trời; tuần; Chủ nhật (trong วันอาทิตย์)','ย์ câm, ต cuối khép t.','อา-ทิด-ยอ'],
 [1,'ฟิล์ม','ฟิม','fim','phim; màng phim','ล์ câm; ม là âm cuối.','ฟิล-มอ'],
 [2,'ญาติ','ยาด','yâat','họ hàng','Không đọc nguyên âm ิ ở cuối. ต khép t.','ยา-ติ'],
 [2,'ชาติ','ชาด','châat','dân tộc, quốc gia','Không đọc ิ cuối; ต khép t.','ชา-ติ'],
 [2,'เกียรติ','เกียด','kìat','danh dự','Không tách รติ thành âm tiết riêng; kết thúc bằng t.','เกีย-ระ-ติ'],
 [2,'สามารถ','สา-มาด','sǎa-mâat','có khả năng','ร không đọc riêng trong âm cuối รถ; kết thúc bằng t.','สา-มาด-ถะ'],
 [2,'เหตุ','เหด','hèet','nguyên nhân, sự việc','ุ cuối không được đọc; ต khép t.','เห-ตุ'],
 [3,'ขนม','ขะ-หนม','khà-nǒm','bánh, đồ ăn vặt','Chèn a ngắn sau ข và tính thanh âm tiết sau theo nhóm cao.','ขะ-นม'],
 [3,'สนุก','สะ-หนุก','sà-nùk','vui','Đọc hai âm tiết; ส dẫn น.','สะ-นุก'],
 [3,'ตลาด','ตะ-หลาด','tà-làat','chợ','Đọc hai âm tiết; ต dẫn ล.','ตะ-ลาด'],
 [3,'กรรม','กัม','kam','nghiệp, hành động','รร ghi a ngắn, ม khép âm.','กะ-ระ-มอ'],
 [3,'บรรทุก','บัน-ทุก','ban-thúk','chở, vận chuyển','รร khi không có âm cuối sau nó ghi an.','บะ-ระ-ทุก'],
 [4,'ฤดู','รึ-ดู','rɯ́-duu','mùa','ฤ ở đây phát âm như รึ.','ริ-ดู'],
 [4,'อังกฤษ','อัง-กริด','aŋ-krìt','Anh, tiếng Anh','ฤ ở đây có âm i; ษ cuối khép t.','อัง-กรึด'],
 [4,'ฤกษ์','เริก','rə̂ək','giờ tốt, thời điểm cát tường','ฤ đọc gần เรอ; ก khép k, ษ์ câm.','รึก'],
 [5,'สระ','สะ','sà','ao, hồ','Đọc một âm tiết trong nghĩa ao, hồ.','สะ-หฺระ','สระน้ำ'],
 [5,'สระ','สะ-หฺระ','sà-rà','nguyên âm','Đọc hai âm tiết khi nói về nguyên âm.','สะ','สระในภาษาไทย']
].map(([g,word,thai,rom,vi,why,wrong,audio])=>({g,word,thai,rom,vi,why,wrong,audio:audio||word}));
let specialGroup=-1,specialRound=null;
function openSpecial(g=-1){specialGroup=g;specialRound=null;spellMode=4;go(4);focusLesson()}
function specialFilter(g){specialGroup=g;specialRound=null;specialReadingView()}
function specialSet(){return specialWords.filter(w=>specialGroup<0||w.g===specialGroup)}
function specialReadingView(){
 const list=specialSet();
 app.innerHTML=spellTabs(4)+'<section class="panel special-panel"><div class="row special-head"><div><h2>Từ có cách đọc đặc biệt</h2><p class="muted">Học theo mẫu đọc và từ ngoại lệ, không phải động từ bất quy tắc như tiếng Anh.</p></div><button class="primary" onclick="startSpecialQuiz()">Luyện nhận diện cách đọc</button></div><div class="special-filters">'+['Tất cả · '+specialWords.length,...readingGroups.map((g,i)=>g.title+' · '+specialWords.filter(w=>w.g===i).length)].map((s,i)=>'<button class="'+(i-1===specialGroup?'on':'')+'" onclick="specialFilter('+(i-1)+')">'+esc(s)+'</button>').join('')+'</div>'+(specialGroup>=0?'<div class="special-tip"><p>'+esc(readingGroups[specialGroup].tip)+'</p><button class="on" onclick="openDay('+readingGroups[specialGroup].day+')">Ôn quy tắc ngày '+(readingGroups[specialGroup].day+1)+'</button></div>':'<p class="muted special-note">Chính tả vẫn giữ nguyên. Dòng “đọc gần như” chỉ giúp nhận biết âm, không phải cách viết của từ.</p>')+guide+'<div class="special-grid">'+list.map(w=>'<article class="special-card"><div class="row"><small>'+esc(readingGroups[w.g].title)+'</small>'+savedWordButton(w.word,w.vi)+'</div><strong lang="th" class="special-word">'+esc(w.word)+'</strong><b>'+esc(w.vi)+'</b><div class="special-pron"><small>Đọc gần như</small><span lang="th">'+esc(w.thai)+'</span><span class="reading">'+esc(w.rom)+'</span></div><p>'+esc(w.why)+'</p><div class="row">'+audioBtn(w.audio)+(w.audio!==w.word?'<small>Nghe trong cụm từ</small>':'')+'</div></article>').join('')+'</div><p class="muted special-note">Tham khảo: <a class="grammar-source" href="https://thai-notes.com/reading/lesson43.html" target="_blank" rel="noopener">Thai Notes – quy tắc đọc</a>; <a class="grammar-source" href="https://palmsamran.com/free-thai-lessons/read-thai-script/thai-clusters/" target="_blank" rel="noopener">Thai clusters</a>.</p></section>';
}
function startSpecialQuiz(){specialRound={list:shuffle(specialSet()).slice(0,10),i:0,score:0,answer:null};specialQuizView();focusLesson()}
function specialQuizView(){
 const r=specialRound,s=r?.list[r.i];
 if(!r)return specialReadingView();
 if(!s){app.innerHTML=spellTabs(4)+'<section class="panel practice-panel"><h2>Hoàn thành lượt luyện</h2><p>Đúng '+r.score+'/'+r.list.length+' từ.</p><div class="actions"><button class="primary" onclick="startSpecialQuiz()">Luyện lại</button><button class="on" onclick="specialRound=null;specialReadingView()">Xem danh sách từ</button></div></section>';return}
 r.options??=shuffle([s.thai,s.wrong]);
 const feedback=r.answer===null?'':'<div class="feedback '+(r.answer===s.thai?'good':'bad')+'"><b>'+(r.answer===s.thai?'Chính xác!':'Chưa đúng.')+'</b><p><span lang="th">'+esc(s.thai)+'</span> · '+esc(s.rom)+' — '+esc(s.why)+'</p>'+audioBtn(s.audio)+'</div><button class="primary full" onclick="nextSpecialQuiz()">'+(r.i+1===r.list.length?'Xem kết quả':'Câu tiếp theo')+'</button>';
 app.innerHTML=spellTabs(4)+'<section class="panel practice-panel special-quiz"><div class="row"><button class="on" onclick="specialRound=null;specialReadingView()">Danh sách từ</button><b class="purple">'+(r.i+1)+'/'+r.list.length+'</b></div><progress max="'+r.list.length+'" value="'+r.i+'" aria-label="Tiến độ luyện"></progress><p>Chọn cách đọc gần đúng với từ</p><h2 lang="th" class="special-quiz-word">'+esc(s.word)+'</h2><p>'+esc(s.vi)+'</p><div class="answers">'+r.options.map((o,i)=>'<button lang="th" '+(r.answer!==null?'disabled class="'+(o===s.thai?'good':o===r.answer?'bad':'')+'"':'')+' onclick="answerSpecial('+i+')">'+esc(o)+'</button>').join('')+'</div>'+feedback+'</section>';
}
function answerSpecial(i){const r=specialRound;if(!r||r.answer!==null)return;r.answer=r.options[i];const w=r.list[r.i],ok=r.answer===w.thai;if(ok)r.score++;activity();specialQuizView()}
function nextSpecialQuiz(){specialRound.i++;specialRound.answer=null;specialRound.options=null;specialQuizView()}
