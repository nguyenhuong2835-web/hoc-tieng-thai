// The Sabai Trail — an original route through the existing 21-day curriculum.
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
function learningStreak(){
 const date=new Date();
 const dayKey=()=>date.toLocaleDateString('sv-SE');
 if(!(db.activity[dayKey()]>0))date.setDate(date.getDate()-1);
 let total=0;
 while(db.activity[dayKey()]>0&&total<36600){total++;date.setDate(date.getDate()-1)}
 return total;
}
function renderStage(stage,next){
 const items=stageDays(stage),done=items.filter(({i})=>db.completed.includes(i)).length;
 return '<section class="stage-block trail-stage '+stage.color+'"><div class="stage-header"><div class="stage-glyph" lang="th">'+stage.glyph+'</div><div class="stage-info"><small>Ngày '+(stage.range[0]+1)+'–'+(stage.range[1]+1)+'</small><h3>'+stage.title+'</h3><p>'+stage.sub+'</p></div><div class="stage-count"><b>'+done+'/'+items.length+'</b><progress max="'+items.length+'" value="'+done+'" aria-label="Tiến độ giai đoạn"></progress></div></div><ol class="trail-days" aria-label="'+esc(stage.title)+'">'+items.map(({d,i},n)=>{
  const completed=db.completed.includes(i),current=i===next&&!completed,entry=completed?'finished':current?'next-day':'future-day';
  const session=db.dailySessions[i],inProgress=session?.schema===dailySchema&&session.step<dailyDone;
  return '<li class="trail-entry '+entry+' '+(n%2?'trail-right':'trail-left')+'"><span class="trail-marker" aria-hidden="true">'+(completed?'✓':i+1)+'</span><button class="day-item trail-card '+entry+'" onclick="openDay('+i+')" '+(current?'aria-current="step"':'')+'><div><div class="day-caption">Ngày '+(i+1)+(current?' · '+(inProgress?'Học tiếp':'Bài tiếp theo'):'')+'</div><h4>'+esc(d.title)+'</h4><span class="day-focus" lang="th">'+esc(d.focus)+'</span></div><span class="day-status">'+(completed?'Đã xong':current?'Mở bài học':'Mở bài')+'</span></button></li>'
 }).join('')+'</ol></section>'
}
function trailProgress(next,completed){
 const total=course.length,percent=Math.round(completed/total*100),streak=learningStreak(),known=db.known.length;
 return '<section class="panel progress-panel"><h3>Tiến độ của bạn</h3><div class="trail-progress-main"><div class="progress-ring" style="--pct:'+percent+'%" role="img" aria-label="Hoàn thành '+percent+' phần trăm"><div><strong>'+completed+'</strong><small>/ '+total+' ngày</small></div></div><div><b>'+percent+'% hoàn thành</b><p class="muted">'+(completed===total?'Bạn đã hoàn thành lộ trình!':'Từng bước đến mục tiêu')+'</p></div></div><div class="streak-card"><span class="streak-icon" aria-hidden="true">✦</span><div><b>'+streak+' ngày liên tiếp</b><small>'+(db.activity[calendarDay()]?'Đã học hôm nay':'Học hôm nay để duy trì chuỗi')+'</small></div></div><div class="trail-metrics"><button onclick="go(0)"><span>Chữ đã học</span><b>'+alphabetLearned().size+'<small> / '+all.length+'</small></b></button><button onclick="go(0)"><span>Chữ đã thuộc</span><b>'+known+'</b></button><button onclick="go(8)"><span>Từ cần ôn</span><b>'+dueWords().length+'</b></button><button onclick="openStories()"><span>Câu chuyện</span><b>'+storyCount()+'<small> / '+storyCatalog.length+'</small></b></button></div><p class="activity-note">Hôm nay: <b>'+(db.activity[calendarDay()]||0)+' lượt luyện tập</b></p></section>'
}
function pathHomeView(){
 const next=dailyRecommended(),completed=db.completed.length;
 app.innerHTML='<section class="path-home"><div class="path-layout trail-layout"><section class="daily-track trail-track">'+dailyHomeCard()+'<div class="trail-heading"><h2>Hành trình 21 ngày</h2><div class="trail-legend"><span><i class="trail-done-key"></i> Đã xong</span><span><i class="trail-next-key"></i> Bài tiếp theo</span></div></div>'+learningStages.map(s=>renderStage(s,next)).join('')+'</section><aside class="path-practice trail-side">'+trailProgress(next,completed)+'<div class="panel practice-panel-home"><h3>Luyện thêm</h3><button class="practice-link" onclick="go(0)"><span class="practice-icon">ก</span><div><b>Bảng chữ cái</b><small>Nghe và tập viết từng chữ</small></div></button><button class="practice-link" onclick="go(4)"><span class="practice-icon">กา</span><div><b>Ghép vần và từ vựng</b><small>Luyện '+topics.reduce((n,t)=>n+t.words.length,0)+' từ và cụm từ</small></div></button><button class="practice-link" onclick="openSpecial()"><span class="practice-icon">ทร</span><div><b>Từ có cách đọc đặc biệt</b><small>Ôn quy tắc và ngoại lệ</small></div></button><button class="practice-link" onclick="openComm(\'grammar\')"><span class="practice-icon">คำ</span><div><b>Ngữ pháp và ghép câu</b><small>Học cách tạo câu có nghĩa</small></div></button><button class="practice-link story-link" onclick="openStories()"><span class="practice-icon">♪</span><div><b>Câu chuyện tương tác</b><small>Đọc, nghe và chọn lời đáp</small></div></button><button class="practice-link" onclick="go(8)"><span class="practice-icon">✓</span><div><b>Ôn tập thông minh</b><small>Flashcard và từ cần ôn</small></div></button></div></aside></div></section>';
}
