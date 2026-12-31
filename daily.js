// Guided active-recall course, v2. Prior completion, bookmarks and review history stay intact.
db.dailySessions??={};db.dailyLegacySessions??={};
const dailySteps=[
 {label:'Ôn chữ cũ',icon:'↻'},
 {label:'Học bài mới',icon:'ก'},
 {label:'Nhận diện',icon:'Aa'},
 {label:'Viết theo trí nhớ',icon:'✎'},
 {label:'Nghe nhận diện',icon:'♪'},
 {label:'Kiểm tra',icon:'✓'}
];
const dailyDone=dailySteps.length, dailySchema=2, dailyThreshold=.8;
let dailyDay=0;
function dailyRecommended(){
 const active=Number.isInteger(db.dailyActive)?db.dailyActive:-1,s=db.dailySessions[active];
 if(active>=0&&active<course.length&&s&&s.step<(s.schema===dailySchema?dailyDone:5))return active;
 return resumeDay();
}
const dailyFirstStep=day=>day===0?1:0;
const dailyTotal=day=>dailyDone-dailyFirstStep(day);
const dailyProgress=(day,step)=>Math.max(0,Math.min(dailyDone,step)-dailyFirstStep(day));
function dailyLabel(day,i){return i===2?masteryTopicLabel(day):dailySteps[i].label}
function dailyHomeCard(){
 const d=dailyRecommended(),s=db.dailySessions[d],finishedToday=db.dailyLastFinish?.date===calendarDay(),done=finishedToday?db.dailyLastFinish.day:null;
 const active=s?.schema===dailySchema&&s.step<dailyDone,progress=active?s.step:dailyFirstStep(d),first=dailyFirstStep(d);
 return '<section class="daily-home"><div class="daily-home-main"><div class="daily-heading"><span class="daily-kicker">'+(finishedToday&&!active?'Đã học hôm nay':'Bài học hôm nay')+'</span><h2>'+esc(finishedToday&&!active?'Ngày '+(done+1)+' · Hoàn thành!':'Ngày '+(d+1)+' · '+course[d].title)+'</h2><p>'+esc(finishedToday&&!active?'Em có thể ôn thêm hoặc bắt đầu ngày kế tiếp khi sẵn sàng.':masteryGoals[d])+'</p></div><button class="primary" onclick="openDaily('+d+')">'+(active?'Tiếp tục học':finishedToday?'Học thêm':'Bắt đầu học')+'</button></div><div class="daily-mini-steps'+(first?' first-day':'')+'">'+dailySteps.slice(first).map((st,n)=>{const i=n+first;return '<div class="'+(active&&i<progress?'done':active&&i===progress?'current':'')+'"><span>'+(active&&i<progress?'✓':st.icon)+'</span><b>'+esc(dailyLabel(d,i))+'</b></div>'}).join('')+'</div>'+(active?'<p class="muted">Đã hoàn thành '+dailyProgress(d,progress)+'/'+dailyTotal(d)+' bước · Lưu tiến độ tự động.</p>':'')+'</section>'
}
function dailyCreate(day){
 const review=day===0?[]:masteryReview(day);
 return {schema:dailySchema,day,started:calendarDay(),step:review.length?0:1,pos:0,picked:null,shown:false,readFallback:false,listenRequested:false,score:0,results:review.length?{}:{review:0},review,recognition:masteryRecognition(day),writing:masteryWriting(day),listen:masteryListenBank(day),test:masteryFinalBank(day),writeDraft:null,writingSelf:{correct:0,needsReview:0}};
}
function dailyState(){return db.dailySessions[dailyDay]}
function openDaily(day=dailyRecommended(),restart=false){
 dailyDay=Math.min(course.length-1,Math.max(0,Number(day)||0));
 const prior=db.dailySessions[dailyDay];
 if(prior?.schema===dailySchema&&prior.step>=2)recordAlphabetLesson(dailyDay);
 if(prior&&prior.schema!==dailySchema){db.dailyLegacySessions[dailyDay]=prior;db.dailySessions[dailyDay]=dailyCreate(dailyDay);tell('Bài luyện mới đã được mở. Tiến độ hoàn thành cũ vẫn được giữ.')}
 else if(!prior||restart)db.dailySessions[dailyDay]=dailyCreate(dailyDay);
 const session=db.dailySessions[dailyDay];
 // Existing day-1 sessions keep all work after the redundant review stage.
 if(dailyDay===0&&session.step===0){session.step=1;session.pos=0;session.shown=false;session.picked=null;session.score=0;session.readFallback=false;session.listenRequested=false;session.review=[];session.results.review=0;}
 db.dailyActive=session.step<dailyDone?dailyDay:null;save();go(9);focusLesson()
}
function dailyNextStage(){
 const s=dailyState();s.step++;s.pos=0;s.picked=null;s.shown=false;s.readFallback=false;s.listenRequested=false;s.score=0;s.writeDraft=null;save();dailyView();focusLesson()
}
function dailyStudyDone(){const s=dailyState();if(!s||s.step!==1)return;recordAlphabetLesson(s.day);dailyNextStage()}
function dailyLessonJump(){openDay(dailyDay)}
function dailyLessonBanner(day){
 const s=db.dailySessions[day],active=db.dailyActive===day&&s?.schema===dailySchema&&s.step===1,done=s?.schema===dailySchema&&s.step===dailyDone;
 return '<div class="daily-course-link"><div><b>'+(active?'Bước '+(2-dailyFirstStep(day))+' · Học bài mới':done?'Buổi học đã hoàn thành':'Luyện nhớ bài theo ngày')+'</b><p class="muted">'+esc(masteryGoals[day])+' Nhận diện, viết và nghe theo đúng chủ đề.</p></div><button class="primary" onclick="openDaily('+day+(done?',true':'')+')">'+(active?'Về buổi học':done?'Luyện lại':s?.schema===dailySchema?'Tiếp tục luyện':'Bắt đầu luyện')+'</button></div>'
}
function dailyLessonFooter(day){
 const s=db.dailySessions[day];
 return db.dailyActive===day&&s?.schema===dailySchema&&s.step===1?'<div class="daily-course-finish"><p>Đã xem từng chữ và nghe mẫu? Tiếp tục sang nhận diện rồi viết theo trí nhớ.</p><button class="primary full" onclick="dailyDay='+day+';go(9);dailyStudyDone()">Đã học bài · Luyện nhận diện</button></div>':''
}
function dailyStepsBar(s){
 const first=dailyFirstStep(s.day);
 return '<ol class="daily-progress-steps'+(first?' first-day':'')+'">'+dailySteps.slice(first).map((st,n)=>{const i=n+first;return '<li class="'+(i<s.step?'done':i===s.step?'active':'')+'"><span>'+(i<s.step?'✓':n+1)+'</span><b>'+esc(dailyLabel(s.day,i))+(i===0&&s.review.length===0?' · Không có':'')+'</b></li>'}).join('')+'</ol>'
}
function dailyView(){
 const s=dailyState();if(!s)return go(6);
 const heading='<div class="daily-top"><button class="on" onclick="go(6);focusLesson()">Lộ trình</button><div><span class="muted">Buổi học có hướng dẫn · Ngày '+(s.day+1)+'</span><h2>'+esc(course[s.day].title)+'</h2></div><b class="purple">'+dailyProgress(s.day,s.step)+'/'+dailyTotal(s.day)+' bước</b></div>'+dailyStepsBar(s);
 let body='';
 if(s.step===0)body=dailyReviewBody(s);
 else if(s.step===1)body='<div class="daily-study"><h3>Học từng chữ và quy tắc</h3><p>'+esc(masteryGoals[s.day])+' Mở nội dung bài để xem tên chữ, âm mẫu, cách viết và quy tắc.</p><div class="daily-focus" lang="th">'+esc(course[s.day].focus)+'</div><button class="primary full" onclick="dailyLessonJump()">Mở nội dung bài học</button><button class="on full" onclick="dailyStudyDone()">Em đã học nội dung · Luyện nhận diện</button></div>';
 else if(s.step===3)body=dailyWritingBody(s);
 else if(s.step<dailyDone)body=dailyQuestionBody(s);
 else body=dailyCompleteBody(s);
 app.innerHTML='<section class="panel daily-session">'+heading+body+'<div class="daily-footer"><button onclick="go(6);focusLesson()">Lưu & về lộ trình</button>'+(s.step===dailyDone?'':'<span class="muted">Tiến độ được lưu trên thiết bị</span>')+'</div></section>';
 if(s.step===3&&s.pos<s.writing.length)dailyBindCanvas();
}
function dailyReviewBody(s){
 const w=s.review[s.pos];if(!w)return '<h3>Đã ôn xong</h3><button class="primary full" onclick="dailyNextStage()">Học bài mới</button>';
 return '<div class="daily-task-header"><h3>'+ (w.symbol?'Ôn mặt chữ và âm cũ':'Ôn từ đến hạn')+'</h3><b>'+ (s.pos+1)+'/'+s.review.length+'</b></div><progress max="'+s.review.length+'" value="'+s.pos+'"></progress><p class="muted">'+(w.symbol?'Tự nhớ tên, âm hoặc cách dùng trước khi lật thẻ.':'Tự nhớ nghĩa trước khi lật thẻ.')+'</p><div class="daily-flash"><strong lang="th">'+esc(w.th)+'</strong>'+(s.shown?'<p>'+esc(w.vi)+'</p>'+(w.tip?'<small>'+esc(w.tip)+'</small>':'')+audioBtn(w.audio||w.th):'<button class="on" onclick="dailyRevealReview()">Lật thẻ</button>')+'</div>'+(s.shown?'<div class="answers"><button class="bad" onclick="dailyReviewRate(false)">Chưa nhớ</button><button class="good" onclick="dailyReviewRate(true)">Đã nhớ</button></div>':'')
}
function dailyRevealReview(){const s=dailyState();s.shown=true;save();dailyView()}
function dailyReviewRate(ok){
 const s=dailyState(),w=s.review[s.pos];if(!w||!s.shown)return;
 if(w.symbol)masteryMark(w,ok);else updateReviewRating(w,ok);
 s.pos++;s.shown=false;save();if(s.pos>=s.review.length){s.results.review=s.review.length;dailyNextStage()}else dailyView()
}
function dailyList(s){return s.step===2?s.recognition:s.step===4?s.listen:s.test}
function dailyQuestionBody(s){
 const list=dailyList(s),q=list[s.pos],last=s.pos+1===list.length;
 if(!q)return dailyStageResult(s,list);
 const picked=s.picked!==null,canSee=!q.listen||s.readFallback||picked;
 const qWord=q.th?'<div class="daily-question-word '+(q.modern?'mastery-modern':'')+'" lang="th">'+esc(q.th)+'</div>':'';
 const caption=q.listen?'<div class="daily-listen"><button id="dailyListenBtn" class="listen" onclick="dailyListen(this)">'+icon(5)+' Nghe</button><button class="on" onclick="dailyShowWord()" '+(canSee?'disabled':'')+'>Xem chữ nếu chưa nghe được</button>'+(canSee?qWord:'<p class="muted">Nghe trước, xem chữ sau.</p>')+'</div>':(qWord?'<div class="daily-flash compact">'+qWord+'</div>':'');
 const feedback=picked?'<div class="feedback '+(q.options[s.picked]===q.answer?'good':'bad')+'" role="status"><b>'+(q.options[s.picked]===q.answer?'Chính xác!':'Chưa đúng · '+esc(q.answer))+'</b><p>'+esc(q.why)+'</p>'+(!q.listen&&q.audio?audioBtn(q.audio):'')+'</div><button class="primary full" onclick="dailyNextQuestion()">'+(last?'Xem kết quả':'Câu tiếp theo')+'</button>':'';
 return '<div class="daily-task-header"><h3>'+esc(dailyLabel(s.day,s.step))+'</h3><b>'+(s.pos+1)+'/'+list.length+'</b></div><progress max="'+list.length+'" value="'+s.pos+'" aria-label="Tiến độ bước"></progress>'+(q.kind?'<p class="mastery-kind">'+esc(q.kind)+'</p>':'')+'<p class="daily-prompt">'+esc(q.prompt)+'</p>'+caption+'<div class="answers daily-answers '+(q.optionThai?'mastery-thai-choices':'')+'">'+q.options.map((o,i)=>'<button '+(picked?'disabled class="'+(o===q.answer?'good':i===s.picked?'bad':'')+'"':q.listen&&!s.listenRequested&&!s.readFallback?'disabled':'')+' onclick="dailyAnswer('+i+')">'+esc(o)+'</button>').join('')+'</div>'+feedback
}
function dailyListen(btn){
 const s=dailyState(),q=dailyList(s)[s.pos];if(!q)return;s.listenRequested=true;
 if(!preferredThaiVoice()){
  s.readFallback=true;save();dailyView();say(q.audio,$('#dailyListenBtn'));return
 }
 save();document.querySelectorAll('.daily-answers button').forEach(b=>{if(s.picked===null)b.disabled=false});say(q.audio,btn)
}
function dailyShowWord(){const s=dailyState();s.readFallback=true;save();dailyView()}
function dailyAnswer(i){
 const s=dailyState(),q=dailyList(s)[s.pos];if(!q||s.picked!==null||!Number.isInteger(i)||!q.options[i])return;
 if(q.listen&&!s.listenRequested&&!s.readFallback)return;
 s.picked=i;const ok=q.options[i]===q.answer;s.score+=+ok;
 if(q.item)masteryMark(q.item,ok);else activity();
 if(s.step===4&&s.readFallback)s.results.listenAssisted=(s.results.listenAssisted||0)+1;
 save();dailyView()
}
function dailyNextQuestion(){const s=dailyState();if(s.picked===null)return;s.pos++;s.picked=null;s.readFallback=false;s.listenRequested=false;save();dailyView()}
function dailyStageResult(s,list){
 const pass=s.score/list.length>=dailyThreshold,final=s.step===5;
 return '<div class="daily-result"><span class="result-symbol">'+(final&&!pass?'↻':'✓')+'</span><h3>'+(final?(pass?'Đạt bài kiểm tra!':'Ôn lại một chút nhé'):'Hoàn thành bước học')+'</h3><strong>'+s.score+'/'+list.length+'</strong><p>'+(final?(pass?'Em có thể hoàn thành ngày học này.':'Cần đạt ít nhất 80% (đúng '+Math.ceil(list.length*dailyThreshold)+'/'+list.length+' câu) để hoàn thành ngày. Hãy xem lại những phần chưa nhớ.'):'Bài sai về mặt chữ được đưa trở lại lịch ôn. Em có thể luyện lại trước khi tiếp tục.')+'</p>'+(s.step===4&&s.results.listenAssisted?'<p class="muted">'+s.results.listenAssisted+' câu có hỗ trợ chữ hoặc thiếu giọng Thái — không tính là nghe thuần túy.</p>':'')+(final&&!pass?'<button class="primary full" onclick="dailyRetryQuestions()">Làm lại kiểm tra</button><button class="on full" onclick="dailyLessonJump()">Xem lại bài học</button>':'<button class="primary full" onclick="dailyFinishStage()">'+(final?'Hoàn thành ngày học':'Sang bước tiếp theo')+'</button>')+(!final?'<button class="on full" onclick="dailyRetryQuestions()">Luyện lại bước này</button>':'')+'</div>'
}
function dailyRetryQuestions(){
 const s=dailyState();s.pos=0;s.picked=null;s.readFallback=false;s.listenRequested=false;s.score=0;
 if(s.step===4)s.results.listenAssisted=0;
 const key=s.step===2?'recognition':s.step===4?'listen':'test';
 s[key]=shuffle(s[key].map(q=>({...q,options:shuffle(q.options)})));save();dailyView()
}
function dailyFinishStage(){
 const s=dailyState(),list=dailyList(s);if(s.pos<list.length)return;
 s.results[s.step===2?'recognition':s.step===4?'listen':'test']={score:s.score,total:list.length};
 if(s.step===5){if(s.score/list.length<dailyThreshold)return;if(!db.completed.includes(s.day)){db.completed.push(s.day);activity()}db.dailyLastFinish={day:s.day,date:calendarDay()};s.finished=calendarDay();db.dailyActive=null}
 dailyNextStage()
}
function dailyCompleteBody(s){
 const r=s.results.test,w=s.results.writing;
 return '<div class="daily-result"><span class="result-symbol">✓</span><h3>Hoàn thành ngày '+(s.day+1)+'!</h3><p>Đã hoàn thành các bước nhận diện, viết, nghe và kiểm tra.</p><strong>'+(r?r.score+'/'+r.total:'✓')+'</strong><p class="muted">Kiểm tra cuối bài'+(w?' · '+w.correct+'/'+w.total+' mục tự đối chiếu đúng':'')+'</p><button class="primary full" onclick="go(6);focusLesson()">Về lộ trình</button>'+(s.day<course.length-1?'<button class="on full" onclick="openDaily('+(s.day+1)+')">Học thêm ngày '+(s.day+2)+'</button>':'')+'<button class="on full" onclick="openDaily('+s.day+',true)">Luyện lại buổi học</button></div>'
}
// Writing is self-assessed: no pretend character-recognition or automated handwriting grade.
function dailyWritingBody(s){
 const item=s.writing[s.pos];
 if(!item)return '<div class="daily-result"><span class="result-symbol">✓</span><h3>Đã luyện viết '+s.writing.length+' chữ/cụm</h3><strong>'+s.writingSelf.correct+'/'+s.writing.length+'</strong><p>Đây là kết quả tự đối chiếu. '+s.writingSelf.needsReview+' mục cần luyện lại được ghi nhận.</p><button class="primary full" onclick="dailyWritingFinish()">Sang bước nghe</button><button class="on full" onclick="dailyWritingRestart()">Tập viết lại</button></div>';
 const d=s.writeDraft??={strokes:[],typed:'',shown:false};
 return '<div class="daily-task-header"><h3>Viết theo trí nhớ</h3><b>'+(s.pos+1)+'/'+s.writing.length+'</b></div><progress max="'+s.writing.length+'" value="'+s.pos+'" aria-label="Tiến độ tập viết"></progress><p class="daily-prompt">'+esc(item.clue)+'</p>'+
 (item.modern?'<div class="daily-question-word mastery-modern mastery-write-clue" lang="th">'+esc(item.th)+'</div>':'')+
 '<p class="muted mastery-write-note">Nghe gợi ý nếu cần. Dùng chuột/ngón tay viết lên ô li hoặc gõ chữ Thái. Mẫu chỉ hiện khi đối chiếu.</p>'+
 (item.audio?'<div class="mastery-write-audio">'+audioBtn(item.audio)+'</div>':'')+
 '<div class="mastery-pad"><canvas id="masteryCanvas" width="760" height="340" aria-label="Ô luyện viết tay"></canvas>'+(d.shown?'<div class="mastery-comparison" lang="th"><small>Mẫu</small><strong>'+esc(item.trace)+'</strong></div>':'')+'</div>'+
 '<div class="mastery-write-tools"><button class="on" onclick="dailyClearInk()">Xóa nét</button><label for="masteryTyped">Hoặc nhập chữ Thái</label><input id="masteryTyped" lang="th" autocomplete="off" '+(d.shown?'disabled':'')+' value="'+esc(d.typed)+'" placeholder="Nhập ở đây" oninput="dailyWriteInput(this.value)"></div>'+
 (d.shown?'<div class="feedback"><b>Đối chiếu với mẫu</b><p>'+esc(item.vi)+(item.tip?' · '+esc(item.tip):'')+'</p>'+(d.typed?'<p>Ký tự đã nhập: <b>'+esc(d.typed)+'</b> · '+(d.typed.trim().normalize('NFC')===item.trace.normalize('NFC')?'Khớp mẫu':'Chưa khớp hoàn toàn')+'</p>':'')+'<p class="muted">Tự xem nét chữ và vị trí dấu; hệ thống không chấm nét chữ tự động.</p></div><div class="mastery-write-actions"><button class="on" onclick="dailyWriteAgain()">Viết lại</button><button class="bad" onclick="dailyWriteRate(false)">Chưa nhớ</button>'+(d.peeked?'':'<button class="primary" onclick="dailyWriteRate(true)">Đã viết đúng</button>')+'</div>':'<button id="masteryReveal" class="primary full" onclick="dailyWriteReveal()" '+(!d.strokes.length&&!d.typed.trim()?'disabled':'')+'>Đối chiếu với mẫu</button><button class="on full mastery-skip" onclick="dailyWriteReveal(true)">Chưa nhớ · xem mẫu</button>')
}
function dailyWriteInput(value){const s=dailyState();s.writeDraft.typed=value;save();dailyWriteEnable()}
function dailyWriteEnable(){const s=dailyState(),b=$('#masteryReveal'),d=s.writeDraft;if(b)b.disabled=!d.strokes.length&&!d.typed.trim()}
function dailyClearInk(){const d=dailyState().writeDraft;d.strokes=[];save();dailyPaint();dailyWriteEnable()}
function dailyWriteReveal(force=false){const d=dailyState().writeDraft;if(!force&&!d.strokes.length&&!d.typed.trim())return;d.shown=true;d.peeked=force;save();dailyView()}
function dailyWriteAgain(){const s=dailyState();s.writeDraft={strokes:[],typed:'',shown:false};save();dailyView()}
function dailyWriteRate(ok){
 const s=dailyState(),c=s.writing[s.pos],d=s.writeDraft;if(!c||!d?.shown)return;
 // A revealed, blank answer cannot count as recalled without making a fresh attempt.
 ok=ok&&!d.peeked&&(d.strokes.length>0||d.typed.trim().normalize('NFC')===c.trace.normalize('NFC'));
 s.writingSelf[ok?'correct':'needsReview']++;masteryMark(c,ok);s.pos++;s.writeDraft=null;save();dailyView()
}
function dailyWritingRestart(){const s=dailyState();s.pos=0;s.writeDraft=null;s.writingSelf={correct:0,needsReview:0};save();dailyView()}
function dailyWritingFinish(){const s=dailyState();if(s.pos<s.writing.length)return;s.results.writing={...s.writingSelf,total:s.writing.length};dailyNextStage()}
function dailyPaint(){
 const c=$('#masteryCanvas'),s=dailyState();if(!c||!s?.writeDraft)return;const ctx=c.getContext('2d');
 ctx.clearRect(0,0,c.width,c.height);
 ctx.strokeStyle='#e6dfef';ctx.lineWidth=1;ctx.setLineDash([6,5]);
 for(let y of [c.height/4,c.height/2,c.height*3/4]){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(c.width,y);ctx.stroke()}
 for(let x=c.width/8;x<c.width;x+=c.width/8){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,c.height);ctx.stroke()}
 ctx.setLineDash([]);ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#4e337f';ctx.fillStyle='#4e337f';ctx.lineWidth=5;
 for(const stroke of s.writeDraft.strokes){if(!stroke.length)continue;ctx.beginPath();ctx.moveTo(stroke[0][0]*c.width,stroke[0][1]*c.height);if(stroke.length===1){ctx.arc(stroke[0][0]*c.width,stroke[0][1]*c.height,2.5,0,Math.PI*2);ctx.fill();continue}for(const p of stroke.slice(1))ctx.lineTo(p[0]*c.width,p[1]*c.height);ctx.stroke()}
}
function dailyBindCanvas(){
 const canvas=$('#masteryCanvas'),draft=dailyState().writeDraft;if(!canvas||!draft)return;dailyPaint();
 let drawing=null,pointer=null;
 const point=e=>{const r=canvas.getBoundingClientRect();return [Math.round(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*1000)/1000,Math.round(Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))*1000)/1000]};
 canvas.addEventListener('pointerdown',e=>{if(draft.shown||pointer!==null||draft.strokes.length>=100)return;e.preventDefault();pointer=e.pointerId;canvas.setPointerCapture(e.pointerId);drawing=[point(e)];draft.strokes.push(drawing);dailyPaint();dailyWriteEnable()});
 canvas.addEventListener('pointermove',e=>{if(!drawing||e.pointerId!==pointer||drawing.length>=400)return;drawing.push(point(e));dailyPaint()});
 const stop=e=>{if(e.pointerId!==pointer)return;drawing=null;pointer=null;save();dailyWriteEnable()};
 canvas.addEventListener('pointerup',stop);canvas.addEventListener('pointercancel',stop);
}
