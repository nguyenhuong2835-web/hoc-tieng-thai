// One home for the 21-day sequence, progress, and complementary practice.
const learningStages=[
 {title:'Làm quen chữ và âm',sub:'Nắm phụ âm, nguyên âm và cách ghép âm đầu tiên.',range:[0,5],glyph:'ก',color:'lavender'},
 {title:'Đọc âm tiết và thanh điệu',sub:'Nhận diện âm cuối, âm sống – chết và năm thanh.',range:[6,10],glyph:'ก่า',color:'mint'},
 {title:'Ghép chữ và quy tắc nâng cao',sub:'Phụ âm dẫn, phụ âm kép, ký hiệu và cách đọc đặc biệt.',range:[11,16],glyph:'กร',color:'peach'},
 {title:'Đọc câu và tổng ôn',sub:'Nhận mặt các kiểu chữ, đọc theo cụm và ôn lại kiến thức.',range:[17,20],glyph:'ไทย',color:'blue'}
];
function resumeDay(){
 const unfinished=course.findIndex((_,i)=>!db.completed.includes(i));
 if(unfinished===-1)return Math.max(0,Math.min(dayNo,course.length-1));
 const savedDay=Math.max(0,Math.min(dayNo,course.length-1));
 return db.completed.includes(savedDay)?unfinished:savedDay;
}
function stageDays(stage){return course.map((d,i)=>({d,i})).filter(({i})=>i>=stage.range[0]&&i<=stage.range[1])}
function renderStage(stage,next){
 const items=stageDays(stage),done=items.filter(({i})=>db.completed.includes(i)).length;
 return '<section class="stage-block '+stage.color+'"><div class="stage-header"><div class="stage-glyph" lang="th">'+stage.glyph+'</div><div class="stage-info"><small>Ngày '+(stage.range[0]+1)+'–'+(stage.range[1]+1)+'</small><h3>'+stage.title+'</h3><p>'+stage.sub+'</p></div><div class="stage-count"><b>'+done+'/'+items.length+'</b><progress max="'+items.length+'" value="'+done+'" aria-label="Tiến độ giai đoạn"></progress></div></div><div class="stage-days">'+items.map(({d,i})=>{
  const completed=db.completed.includes(i),current=i===next&&!completed;
  return '<button class="day-item '+(completed?'finished':current?'next-day':'')+'" onclick="openDay('+i+')"><span class="day-number">'+(completed?'✓':i+1)+'</span><div><div class="day-caption">Ngày '+(i+1)+(current?' · Học tiếp':'')+'</div><h4>'+d.title+'</h4><span class="day-focus" lang="th">'+esc(d.focus)+'</span></div><span class="day-status">'+(completed?'Đã xong':current?'Bắt đầu':'Mở bài')+'</span></button>'
 }).join('')+'</div></section>'
}
function pathHomeView(){
 const next=dailyRecommended(),completed=db.completed.length,allDone=completed>=course.length;
 app.innerHTML='<section class="path-home">'+dailyHomeCard()+'<div class="path-summary"><div><span class="muted">Khóa tự học 21 ngày</span><h2>Lộ trình của Hường</h2><p>'+(allDone?'Em đã hoàn thành cả khóa. Chọn ngày bất kỳ để ôn lại.':'Bắt đầu hoặc học tiếp ngay tại từng ngày bên dưới.')+'</p></div><div class="path-progress"><strong>'+completed+'<small> / '+course.length+' ngày</small></strong><progress max="'+course.length+'" value="'+completed+'" aria-label="Tiến độ toàn khóa"></progress><button class="primary" onclick="openDaily('+next+')">'+(allDone?'Ôn lại ngày ':'Tiếp tục ngày ')+(next+1)+'</button></div></div><div class="path-stats"><button onclick="go(0)"><span>Chữ đã thuộc</span><b>'+db.known.length+' <small>/ '+all.length+'</small></b></button><button onclick="go(8)"><span>Từ cần ôn</span><b>'+dueWords().length+'</b></button><button onclick="openStories()"><span>Câu chuyện đã hoàn thành</span><b>'+storyCount()+' <small>/ '+storyCatalog.length+'</small></b></button><div><span>Lượt học hôm nay</span><b>'+(db.activity[calendarDay()]||0)+'</b></div></div><div class="path-layout"><section class="daily-track">'+learningStages.map(s=>renderStage(s,next)).join('')+'</section><aside class="path-practice"><div class="panel"><h3>Luyện thêm</h3><p class="muted">Dùng các bài luyện song song với lộ trình.</p><button class="practice-link" onclick="go(0)"><span class="practice-icon">ก</span><div><b>Bảng chữ cái</b><small>Nghe và tập viết từng chữ</small></div></button><button class="practice-link" onclick="go(4)"><span class="practice-icon">กา</span><div><b>Ghép vần và từ vựng</b><small>Luyện '+topics.reduce((n,t)=>n+t.words.length,0)+' từ và cụm từ</small></div></button><button class="practice-link" onclick="openSpecial()"><span class="practice-icon">ทร</span><div><b>Từ có cách đọc đặc biệt</b><small>Ôn quy tắc và ngoại lệ</small></div></button><button class="practice-link" onclick="openComm(\'grammar\')"><span class="practice-icon">คำ</span><div><b>Ngữ pháp và ghép câu</b><small>Học cách tạo câu có nghĩa</small></div></button><button class="practice-link story-link" onclick="openStories()"><span class="practice-icon">💬</span><div><b>Câu chuyện tương tác</b><small>Đọc, nghe và chọn lời đáp</small></div></button><button class="practice-link" onclick="go(8)"><span class="practice-icon">✓</span><div><b>Ôn tập thông minh</b><small>Flashcard và từ cần ôn</small></div></button></div></aside></div></section>';
}
