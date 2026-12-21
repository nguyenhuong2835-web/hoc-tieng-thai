// The guided session is keyed by course day. The original course and stored progress remain intact.
db.dailySessions??={};
const dailySteps=[
 {label:'Ôn từ cũ',sub:'Tối đa 5 từ đến hạn',icon:'↻'},
 {label:'Học bài mới',sub:'Chữ, âm và quy tắc',icon:'ก'},
 {label:'Nhớ từ vựng',sub:'Nhận diện nghĩa của từ',icon:'คำ'},
 {label:'Luyện nghe',sub:'Nghe trước, xem chữ sau',icon:'♪'},
 {label:'Kiểm tra cuối bài',sub:'Đạt ít nhất 75%',icon:'✓'}
];
let dailyDay=0;
function dailyRecommended(){
 const active=Number.isInteger(db.dailyActive)?db.dailyActive:-1;
 if(active>=0&&active<course.length&&db.dailySessions[active]?.step<5)return active;
 return resumeDay();
}
function dailyHomeCard(){
 const d=dailyRecommended(),s=db.dailySessions[d],finishedToday=db.dailyLastFinish?.date===calendarDay(),done=finishedToday?db.dailyLastFinish.day:null;
 const active=s&&s.step<5,progress=active?s.step:0,dues=dueWords().length;
 return '<section class="daily-home"><div class="daily-home-main"><div class="daily-heading"><span class="daily-kicker">'+(finishedToday?'Đã học hôm nay':'Bài học hôm nay')+'</span><h2>'+esc(finishedToday&&!active?'Ngày '+(done+1)+' · Hoàn thành!':'Ngày '+(d+1)+' · '+course[d].title)+'</h2><p>'+(finishedToday&&!active?'Em có thể ôn thêm hoặc bắt đầu ngày kế tiếp khi sẵn sàng.':(dues?dues+' từ đến hạn ôn · ':'Chưa có từ đến hạn · ')+'Khoảng 20–30 phút, tùy tốc độ học.')+'</p></div><button class="primary" onclick="openDaily('+d+')">'+(active?'Tiếp tục học':finishedToday?'Học thêm':'Bắt đầu học')+'</button></div><div class="daily-mini-steps">'+dailySteps.map((st,i)=>'<div class="'+(active&&i<progress?'done':active&&i===progress?'current':'')+'"><span>'+(active&&i<progress?'✓':st.icon)+'</span><b>'+esc(st.label)+'</b></div>').join('')+'</div>'+(active?'<p class="muted">Đã hoàn thành '+progress+'/5 bước · Lưu tiến độ tự động.</p>':'')+'</section>'
}
function dailyWords(day){
 return course[day].words.map(([th,rom,vi,why])=>({th,rom,vi,why,audio:th==='สระ'?(vi==='ao, hồ'?'สระน้ำ':'สระในภาษาไทย'):th}))
}
function dailyWordQ(w,words,listen=false){
 const distractors=[...new Set([...words.map(v=>v.vi),...course.flatMap(d=>d.words.map(v=>v[2]))])].filter(v=>v!==w.vi);
 const near=words.map(v=>v.vi).filter(v=>v!==w.vi), alternatives=[...new Set([...shuffle(near),...shuffle(distractors)])].slice(0,2);
 return {prompt:listen?'Nghe rồi chọn nghĩa của từ':'Chọn nghĩa đúng',th:w.th,rom:w.rom,vi:w.vi,audio:w.audio,answer:w.vi,options:shuffle([w.vi,...alternatives]),why:w.why,word:true,listen};
}
function dailyCreate(day){
 const words=dailyWords(day),d=course[day];
 const review=dueWords().slice(0,5).map(w=>({th:w.th,vi:w.vi}));
 const vocab=shuffle(words).map(w=>dailyWordQ(w,words));
 const listen=shuffle(words).slice(0,3).map(w=>dailyWordQ(w,words,true));
 const test=[{prompt:d.ask,answer:d.opts[0],options:shuffle(d.opts),why:d.why},...shuffle(words).slice(0,3).map(w=>dailyWordQ(w,words))];
 return {day,started:calendarDay(),step:review.length?0:1,pos:0,picked:null,shown:false,readFallback:false,listenRequested:false,score:0,results:review.length?{}:{review:0},review,vocab,listen,test};
}
function dailyState(){return db.dailySessions[dailyDay]}
function openDaily(day=dailyRecommended(),restart=false){
 dailyDay=Math.min(course.length-1,Math.max(0,Number(day)||0));
 const prior=db.dailySessions[dailyDay];
 if(!prior||restart)db.dailySessions[dailyDay]=dailyCreate(dailyDay);
 db.dailyActive=dailyDay;save();go(9);focusLesson()
}
function dailyNextStage(){
 const s=dailyState();s.step++;s.pos=0;s.picked=null;s.shown=false;s.readFallback=false;s.listenRequested=false;s.score=0;save();dailyView();focusLesson()
}
function dailyStudyDone(){
 const s=dailyState();if(!s||s.step!==1)return;
 dailyNextStage()
}
function dailyLessonJump(){openDay(dailyDay)}
function dailyLessonBanner(day){
 const s=db.dailySessions[day],active=db.dailyActive===day&&s?.step===1;
 return '<div class="daily-course-link"><div><b>'+(active?'Bước 2 · Học bài mới':'Học có hướng dẫn')+'</b><p class="muted">'+(active?'Đọc, nghe và tập viết bài này trước khi sang bài luyện.':'Ôn từ cũ, học bài này, luyện từ, nghe và kiểm tra.')+'</p></div><button class="'+(active?'primary':'on')+'" onclick="openDaily('+day+')">'+(active?'Về buổi học':'Mở buổi học')+'</button></div>'
}
function dailyLessonFooter(day){
 const s=db.dailySessions[day];
 return db.dailyActive===day&&s?.step===1?'<div class="daily-course-finish"><p>Đã xem nội dung và luyện chữ? Tiếp tục củng cố từ vựng trong buổi học.</p><button class="primary full" onclick="dailyDay='+day+';go(9);dailyStudyDone()">Đã học bài · Luyện từ vựng</button></div>':''
}
function dailyStepsBar(s){
 return '<ol class="daily-progress-steps">'+dailySteps.map((st,i)=>'<li class="'+(i<s.step?'done':i===s.step?'active':'')+'"><span>'+(i<s.step?'✓':i+1)+'</span><b>'+esc(st.label)+(i===0&&s.review.length===0?' · Chưa đến hạn':'')+'</b></li>').join('')+'</ol>'
}
function dailyView(){
 const s=dailyState();if(!s)return go(6);
 const heading='<div class="daily-top"><button class="on" onclick="go(6);focusLesson()">Lộ trình</button><div><span class="muted">Buổi học có hướng dẫn · Ngày '+(s.day+1)+'</span><h2>'+esc(course[s.day].title)+'</h2></div><b class="purple">'+Math.min(s.step,5)+'/5 bước</b></div>'+dailyStepsBar(s);
 let body='';
 if(s.step===0)body=dailyReviewBody(s);
 else if(s.step===1)body='<div class="daily-study"><h3>Học bài mới</h3><p>Đọc phần quy tắc, nghe âm mẫu và tập viết những chữ chính của ngày '+(s.day+1)+'.</p><div class="daily-focus" lang="th">'+esc(course[s.day].focus)+'</div><button class="primary full" onclick="dailyLessonJump()">Mở nội dung bài học</button><button class="on full" onclick="dailyStudyDone()">Em đã học nội dung · Tiếp tục</button></div>';
 else if(s.step<5)body=dailyQuestionBody(s);
 else body=dailyCompleteBody(s);
 app.innerHTML='<section class="panel daily-session">'+heading+body+'<div class="daily-footer"><button onclick="go(6);focusLesson()">Lưu & về lộ trình</button>'+(s.step===5?'':'<span class="muted">Tiến độ được lưu trên thiết bị</span>')+'</div></section>'
}
function dailyReviewBody(s){
 const w=s.review[s.pos];if(!w)return '<h3>Đã ôn xong từ cũ</h3><button class="primary full" onclick="dailyNextStage()">Học bài mới</button>';
 return '<div class="daily-task-header"><h3>Ôn từ cũ</h3><b>'+ (s.pos+1)+'/'+s.review.length+'</b></div><p class="muted">Tự nhớ nghĩa trước khi lật thẻ.</p><div class="daily-flash"><strong lang="th">'+esc(w.th)+'</strong>'+audioBtn(w.th)+(s.shown?'<p>'+esc(w.vi)+'</p>':'<button class="on" onclick="dailyRevealReview()">Lật thẻ</button>')+'</div>'+(s.shown?'<div class="answers"><button class="bad" onclick="dailyReviewRate(false)">Chưa nhớ</button><button class="good" onclick="dailyReviewRate(true)">Đã nhớ</button></div>':'')
}
function dailyRevealReview(){const s=dailyState();s.shown=true;save();dailyView()}
function dailyReviewRate(ok){
 const s=dailyState(),w=s.review[s.pos];if(!w||!s.shown)return;
 updateReviewRating(w,ok);s.pos++;s.shown=false;save();if(s.pos>=s.review.length){s.results.review=s.review.length;dailyNextStage()}else dailyView()
}
function dailyList(s){return s.step===2?s.vocab:s.step===3?s.listen:s.test}
function dailyQuestionBody(s){
 const list=dailyList(s),q=list[s.pos],last=s.pos+1===list.length;
 if(!q)return dailyStageResult(s,list);
 const picked=s.picked!==null;
 const canSee=!q.listen||s.readFallback||picked;
 const qWord=q.th?'<div class="daily-question-word" lang="th">'+esc(q.th)+(q.th==='สระ'?' <small>('+esc(q.rom)+')</small>':'')+'</div>':'';
 const caption=q.listen?'<div class="daily-listen"><button class="listen" onclick="dailyListen(this)">'+icon(5)+' Nghe</button>'+'<button class="on" onclick="dailyShowWord()" '+(canSee?'disabled':'')+'>Xem chữ nếu chưa nghe được</button>'+(canSee?qWord:'<p class="muted">Chữ Thái sẽ hiện sau khi em trả lời.</p>')+'</div>':(qWord?'<div class="daily-flash compact">'+qWord+audioBtn(q.audio)+'</div>':'');
 return '<div class="daily-task-header"><h3>'+esc(dailySteps[s.step].label)+'</h3><b>'+(s.pos+1)+'/'+list.length+'</b></div><progress max="'+list.length+'" value="'+s.pos+'" aria-label="Tiến độ bước"></progress><p class="daily-prompt">'+esc(q.prompt)+'</p>'+caption+'<div class="answers daily-answers">'+q.options.map((o,i)=>'<button '+(picked?'disabled class="'+(o===q.answer?'good':i===s.picked?'bad':'')+'"':q.listen&&!s.listenRequested&&!s.readFallback?'disabled':'')+' onclick="dailyAnswer('+i+')">'+esc(o)+'</button>').join('')+'</div>'+(picked?'<div class="feedback '+(q.options[s.picked]===q.answer?'good':'bad')+'" role="status"><b>'+(q.options[s.picked]===q.answer?'Chính xác!':'Chưa đúng · '+esc(q.answer))+'</b><p>'+esc(q.why)+'</p></div><button class="primary full" onclick="dailyNextQuestion()">'+(last?'Xem kết quả':'Câu tiếp theo')+'</button>':'')
}
function dailyListen(btn){const s=dailyState(),q=dailyList(s)[s.pos];if(!q)return;s.listenRequested=true;save();document.querySelectorAll('.daily-answers button').forEach(b=>{if(s.picked===null)b.disabled=false});say(q.audio,btn)}
function dailyShowWord(){const s=dailyState();s.readFallback=true;save();dailyView()}
function dailyAnswer(i){
 const s=dailyState(),q=dailyList(s)[s.pos];if(!q||s.picked!==null)return;
 s.picked=i;const ok=q.options[i]===q.answer;s.score+=+ok;
 if(q.word)recordStudyWord(q.th,q.vi,ok);else activity();
 if(s.step===3&&s.readFallback)s.results.listenAssisted=(s.results.listenAssisted||0)+1;
 save();dailyView()
}
function dailyNextQuestion(){const s=dailyState();if(s.picked===null)return;s.pos++;s.picked=null;s.readFallback=false;s.listenRequested=false;save();dailyView()}
function dailyStageResult(s,list){
 const pass=s.score/list.length>=.75,final=s.step===4;
 return '<div class="daily-result"><span class="result-symbol">'+(final&&!pass?'↻':'✓')+'</span><h3>'+(final?(pass?'Đạt bài kiểm tra!':'Ôn lại một chút nhé'):'Hoàn thành bước học')+'</h3><strong>'+s.score+'/'+list.length+'</strong><p>'+(final?(pass?'Em có thể hoàn thành ngày học này.':'Cần đúng ít nhất 75% để hoàn thành ngày. Hãy xem lại bài rồi thử lại.'):'Kết quả được lưu; từ chưa nhớ đã được đưa vào lịch ôn.')+'</p>'+(s.step===3&&s.results.listenAssisted?'<p class="muted">'+s.results.listenAssisted+' câu có dùng chữ Thái hỗ trợ — không tính là nghe thuần túy.</p>':'')+(final&&!pass?'<button class="primary full" onclick="dailyRetryTest()">Làm lại kiểm tra</button><button class="on full" onclick="dailyLessonJump()">Xem lại bài học</button>':'<button class="primary full" onclick="dailyFinishStage()">'+(final?'Hoàn thành ngày học':'Sang bước tiếp theo')+'</button>')+'</div>'
}
function dailyRetryTest(){const s=dailyState();s.pos=0;s.picked=null;s.readFallback=false;s.listenRequested=false;s.score=0;s.test=shuffle(s.test.map(q=>({...q,options:shuffle(q.options)})));save();dailyView()}
function dailyFinishStage(){
 const s=dailyState(),list=dailyList(s);if(s.pos<list.length)return;
 s.results[['','','vocab','listen','test'][s.step]]={score:s.score,total:list.length};
 if(s.step===4){if(s.score/list.length<.75)return;if(!db.completed.includes(s.day)){db.completed.push(s.day);activity()}db.dailyLastFinish={day:s.day,date:calendarDay()};s.finished=calendarDay();db.dailyActive=null}
 dailyNextStage()
}
function dailyCompleteBody(s){
 const r=s.results.test;
 return '<div class="daily-result"><span class="result-symbol">✓</span><h3>Hoàn thành ngày '+(s.day+1)+'!</h3><p>Đã hoàn thành buổi học có hướng dẫn. Tiến độ 21 ngày và lịch ôn đã cập nhật.</p><strong>'+(r?r.score+'/'+r.total:'✓')+'</strong><p class="muted">Kiểm tra cuối bài</p><button class="primary full" onclick="go(6);focusLesson()">Về lộ trình</button>'+(s.day<course.length-1?'<button class="on full" onclick="openDaily('+(s.day+1)+')">Học thêm ngày '+(s.day+2)+'</button>':'')+'<button class="on full" onclick="openDaily('+s.day+',true)">Luyện lại buổi học</button></div>'
}
