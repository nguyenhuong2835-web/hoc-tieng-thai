// Original, lesson-specific active recall. The existing 21-day outline is preserved.
db.masteryCards??={};
const masteryGoals=[
 'Nhớ ก อ จ và nguyên âm –า; phân biệt tên chữ với âm đầu.',
 'Nhớ sáu phụ âm trung còn lại và ba nguyên âm dài mới.',
 'Phân biệt sáu nguyên âm ngắn/dài và vị trí viết.',
 'Nhận mặt 11 phụ âm cao; nhớ âm đầu bật hơi và chữ cổ.',
 'Nhận mặt 14 phụ âm thấp có cặp; ghép chữ cao với chữ thấp cùng âm.',
 'Nhớ mười phụ âm thấp đơn và nhận diện ba nguyên âm đôi.',
 'Nhận diện tám âm cuối và phân biệt âm tắc với âm vang.',
 'Nhận diện nguyên âm đổi dạng khi có phụ âm cuối.',
 'Phân loại âm tiết sống/chết từ cấu tạo.',
 'Tính thanh điệu không dấu theo nhóm chữ, âm cuối và độ dài.',
 'Nhận diện bốn dấu thanh và suy ra năm thanh điệu.',
 'Phân biệt ห/อ dẫn và chữ thực sự phát âm.',
 'Nhận diện âm đệm và tách âm tiết.',
 'Phân biệt phụ âm kép thật, giả và chữ câm.',
 'Nhớ ký hiệu lặp, viết tắt, câm và rút ngắn.',
 'Tìm cách đọc รร, ร cuối và từ đồng hình.',
 'Nhận ra cách đọc ฤ, ฤๅ theo từng từ.',
 'Tách câu thành cụm nghĩa, nhận diện vai trò của từ.',
 'Phân biệt chính tả ใ và ไ bằng nghĩa, không chỉ bằng âm.',
 'Nhận mặt chữ ở hai kiểu font Thái.',
 'Ôn mặt chữ, âm, vần, thanh và quy tắc toàn khóa.'
];
const masteryTopicLabel=d=>d<6?'Nhận mặt chữ':d===19?'Nhận diện kiểu chữ':'Phân biệt & vận dụng';
const masteryCardKey=(day,g)=>'d'+day+':'+g;
function masteryCardItems(day){
 if(day<6)return material(day).map(a=>{
  const vowel=a.tag==='Nguyên âm',key=vowel?a.sub:a.glyph;
  return {id:masteryCardKey(day,key),day,th:key,vi:vowel?'Âm '+a.caption:a.caption+' · '+a.tag,
    name:a.caption,tag:a.tag,tip:a.tip,audio:a.audio,trace:a.trace,sub:a.sub,vowel};
 });
 if(day===6)return [...'กดบงนมยว'].map(c=>({id:masteryCardKey(day,c),day,th:c,vi:'Âm cuối /'+finalSounds[c][0]+'/',name:finalSounds[c][0],tag:'Âm cuối',tip:finalSounds[c][1],audio:letters.find(a=>a.c===c).s,trace:c}));
 if([7,10,14,16,18].includes(day))return material(day).filter(a=>day===18||a.tag!=='Nhóm trung'&&a.tag!=='Nhóm cao'&&a.tag!=='Nhóm thấp').map(a=>{
  const pattern=a.sub||a.glyph;
  return {id:masteryCardKey(day,pattern),day,th:pattern,vi:a.caption+' · '+a.tip,name:a.caption,tag:a.tag,tip:a.tip,audio:a.audio,trace:a.trace};
 });
 return course[day].words.filter((w,i,arr)=>arr.findIndex(v=>v[0]===w[0])===i).map(([th,rom,vi,why])=>({id:masteryCardKey(day,th),day,th,vi:rom+' · '+vi,name:vi,tag:'Từ mẫu',tip:why,audio:th==='สระ'?'สระน้ำ':th,trace:th}));
}
function masteryMark(item,ok){
 const k=item.id;if(!k)return;
 const r=db.masteryCards[k]??={day:item.day,th:item.th,vi:item.vi,audio:item.audio,trace:item.trace,tip:item.tip,right:0,misses:0,due:0};
 r.right+=(ok?1:0);r.misses+=ok?0:1;r.lastCorrect=!!ok;r.last=Date.now();
 r.due=Date.now()+(ok?Math.min(7,Math.max(1,r.right))*864e5:0);activity();save();
}
function masteryReview(day){
 let catalogue=Array.from({length:day+1},(_,i)=>[...masteryWriting(i),...masteryCardItems(i)]).flat();
 let byId=new Map(catalogue.map(c=>[c.id,c]));
 let due=Object.entries(db.masteryCards).filter(([k,v])=>v.day<=day&&v.due<=Date.now()&&byId.has(k)).sort((a,b)=>(b[1].misses-a[1].misses)||a[1].due-b[1].due).slice(0,4).map(([k])=>byId.get(k));
 const prior=day>0?shuffle(masteryCardItems(day-1)):[];
 let items=[...new Map([...due,...prior].map(c=>[c.id,c])).values()].slice(0,6).map(c=>({...c,symbol:true}));
 return [...items,...dueWords().slice(0,2).map(w=>({th:w.th,vi:w.vi,audio:w.th,word:true}))];
}
function masteryQ(prompt,answer,choices,why,extra={}){
 const options=shuffle([...new Set([answer,...choices.filter(x=>x!==answer)])].slice(0,4));
 if(options.length<2)throw new Error('Missing options for '+prompt);
 return {prompt,answer,options,why,...extra};
}
function masteryEarlyBank(day){
 const cards=masteryCardItems(day);
 const prior=Array.from({length:day+1},(_,i)=>masteryCardItems(i)).flat();
 const unique=[...new Map(prior.map(c=>[c.th,c])).values()];
 return cards.flatMap(c=>{
  const peers=unique.filter(x=>x.vowel===c.vowel&&x.th!==c.th);
  const extraShapes=c.vowel?['–ะ','–า','–ิ','–ี','–ุ','–ู','เ–','แ–','เ–อ','เ–ีย','เ–ือ','–ัว']:letters.map(a=>a.c);
  const extraNames=c.vowel?['a','aa','i','ii','u','uu','ee','ɛɛ','əə','ia','ɯa','ua']:letters.map(a=>a.r);
  const item={item:c,audio:c.audio};
  const why=c.th+' · '+c.name+' · '+c.tip;
  const shapes=[...shuffle(peers.map(x=>x.th)),...shuffle(extraShapes)];
  const names=[...shuffle(peers.map(x=>x.name)),...shuffle(extraNames)];
  return [
   masteryQ(c.vowel?'Âm của nguyên âm này là gì?':'Chọn tên chữ đúng',c.name,names,why,{...item,th:c.th,kind:'Nhận diện',optionThai:false}),
   masteryQ(c.vowel?'Chọn ký hiệu nguyên âm có âm '+c.name:'Chọn chữ có tên '+c.name,c.th,shapes,why,{...item,kind:'Nhớ lại mặt chữ',optionThai:true})
  ];
 });
}
function masteryRules(day){
 const ruleSets={
 0:[['Chữ nào làm chỗ tựa cho nguyên âm trong อา?','อ','ก','จ','า','อ làm phụ âm tựa.'],['ก thuộc nhóm phụ âm nào?','Trung','Cao','Thấp','','ก là phụ âm trung.'],['Âm đầu của จ gần âm nào?','/tɕ/ (gần ch)','/k/','/m/','','จ không bật hơi mạnh.']],
 1:[['ด và ฎ cùng có âm đầu nào?','/d/','/t/','/b/','','Cả hai gần âm đ.'],['Cặp nào có nét phải nhô cao hơn?','ป','บ','ด','ต','ป khác บ ở nét cao.'],['เ– đặt ở vị trí nào?','Trước phụ âm','Sau phụ âm','Dưới phụ âm','','Khi đọc vẫn bắt đầu bằng phụ âm.']],
 2:[['Nguyên âm nào ngắn?','–ิ','–ี','–ู','–า','–ิ là i ngắn.'],['Dấu –ู được viết ở đâu?','Dưới phụ âm','Trên phụ âm','Trước phụ âm','','–ู là uu dài viết dưới.'],['Chọn cặp chỉ khác độ dài','ดุ / ดู','ดุ / ดี','ดุ / ตุ','','Cùng âm đầu d, u ngắn và uu dài.']],
 3:[['Chữ nào thuộc nhóm cao?','ข','ค','ก','ง','ข là nhóm cao; ค thấp và ก trung.'],['Chữ cổ ít còn dùng trong nhóm cao là?','ฃ','ข','ฉ','ห','ฃ là chữ cổ.'],['Âm đầu của ฝ gần âm nào?','/f/','/p/','/b/','','ฝ là âm xát f.']],
 4:[['Chọn chữ thấp cùng âm đầu với ผ','พ','ป','บ','ม','ผ và พ có âm /pʰ/.'],['Chữ thấp tương ứng với ข là?','ค','ก','ง','จ','ข và ค có âm /kʰ/.'],['Chọn chữ thấp cùng âm đầu với ส','ซ','ช','ฉ','จ','ส và ซ có âm /s/.'],['Chữ cổ của nhóm này là?','ฅ','ค','ฆ','ฮ','ฅ là chữ cổ.']],
 5:[['Chữ thấp đơn có âm /ŋ/ là?','ง','น','ม','ญ','ง gần ng.'],['ณ và น có chung âm đầu nào?','/n/','/m/','/j/','','Cả hai có âm n.'],['Chọn nguyên âm ghi âm ư-a','เ–ือ','เ–ีย','–ัว','แ–','เ–ือ là nguyên âm đôi ư-a.']],
 6:[['Âm cuối của ก là gì?','/k/','/t/','/p/','/n/','ก cuối là k khép.'],['Âm cuối của ท trong บาท?','/t/','/k/','/p/','/ŋ/','ท ở cuối quy về /t/.'],['Âm cuối của พ trong ภาพ?','/p/','/t/','/k/','/m/','พ ở cuối quy về /p/.'],['Âm cuối của ร trong อาหาร?','/n/','/r/','/m/','/j/','ร đứng cuối âm tiết đọc n.'],['Nhóm âm cuối nào là âm tắc?','ก ด บ','ง น ม','ย ว น','น ม ง','Ba âm tắc tương ứng k, t, p.'],['Âm cuối của ทอง?','/ŋ/','/n/','/m/','/k/','ง cuối là âm ng.'],['Âm cuối của สาม?','/m/','/n/','/p/','/w/','ม cuối ngân m.'],['Âm cuối của สวย?','/j/','/w/','/n/','/t/','ย cuối lướt về i.'],['Âm cuối của ดาว?','/w/','/j/','/m/','/p/','ว cuối lướt về u.']],
 7:[['–ะ đổi thành dạng nào khi có âm cuối trong กัน?','–ั–','–า','–ว–','เ–็–','กัน dùng mai han-akat.'],['Nhận dạng nguyên âm trong เด็ก','เ–็–','เ–','–ั–','–ว–','Dấu ็ giúp ghi ê ngắn.'],['Nguyên âm rút gọn trong สวน từ dạng nào?','–ัว','–า','–ะ','–ู','Khi có âm cuối, –ัว có thể còn –ว–.'],['Cụm nào ghép đúng ก + –ะ + น?','กัน','กะน','กาน','กน','–ะ đổi sang –ั trước น.'],['Trong คน, nguyên âm ngắn nào bị ẩn?','โ–ะ','เ–','–า','–ี','คน đọc khon, o ngắn ẩn.']],
 8:[['มา là âm tiết sống hay chết?','Sống','Chết','','','Nguyên âm dài mở → sống.'],['กะ là âm tiết sống hay chết?','Chết','Sống','','','Nguyên âm ngắn mở → chết.'],['กิน là âm tiết sống hay chết?','Sống','Chết','','','น cuối là âm vang.'],['ปาก là âm tiết sống hay chết?','Chết','Sống','','','ก là âm cuối tắc.'],['บ้าน có kết thúc bằng gì?','Âm vang /n/','Âm tắc /k/','Âm mở ngắn','','น là n vang.'],['Chọn âm tiết chết','นก','มา','กิน','ดาว','ก cuối làm âm tiết chết.']],
 9:[['มา không dấu, nhóm thấp + sống → thanh nào?','Ngang','Lên','Thấp','Cao','Nhóm thấp sống không dấu → ngang.'],['หา không dấu, nhóm cao + sống → thanh nào?','Lên','Ngang','Thấp','Xuống','ห cao, –า dài sống → lên.'],['ปาก nhóm trung + âm chết → thanh nào?','Thấp','Ngang','Cao','Xuống','Nhóm trung, chết không dấu → thấp.'],['นก nhóm thấp + chết ngắn → thanh nào?','Cao','Xuống','Thấp','Lên','Âm chết ngắn ở nhóm thấp → cao.'],['มาก nhóm thấp + chết dài → thanh nào?','Xuống','Cao','Ngang','Lên','Âm chết dài ở nhóm thấp → xuống.'],['Trước khi tính thanh, cần biết điều gì?','Nhóm chữ, âm sống/chết, độ dài','Nghĩa tiếng Việt','Số nét chữ','','Các yếu tố cấu tạo quyết định thanh.']],
 10:[['ก่า có thanh nào?','Thấp','Ngang','Xuống','Cao','ก trung + ่ → thấp.'],['ก้า có thanh nào?','Xuống','Thấp','Cao','Lên','ก trung + ้ → xuống.'],['ก๊า có thanh nào?','Cao','Ngang','Xuống','Lên','ก trung + ๊ → cao.'],['ก๋า có thanh nào?','Lên','Cao','Ngang','Thấp','ก trung + ๋ → lên.'],['Chọn dấu mai ek','่','้','๊','๋','Mai ek = ่.'],['แม่ có thanh nào?','Xuống','Thấp','Ngang','Lên','ม thấp + ่ → xuống.'],['ม้า có thanh nào?','Cao','Thấp','Ngang','Xuống','ม thấp + ้ → cao.']],
 11:[['Trong หมา, chữ nào phát âm đầu thực sự?','ม','ห','า','อ','ห dẫn, không phát âm h riêng.'],['หมา tính thanh như nhóm nào?','Cao','Thấp','Trung','','ห dẫn làm nhóm tính thanh thành cao.'],['Trong อยู่, chữ nào làm phụ âm dẫn?','อ','ย','ู','่','อ dẫn ย, một trong bốn từ đặc biệt.'],['Từ nào có อ dẫn ย?','อยาก','ยาก','หมา','มา','อยาก thuộc bốn từ đặc biệt.'],['Chọn nhóm bốn từ có อ dẫn','อย่า อยู่ อย่าง อยาก','มา หมา ม้า แม่','ไป ใจ ใน ใหม่','','Nhớ bốn từ có อ dẫn ย.']],
 12:[['ขนม tách nhịp đọc gần như thế nào?','ขะ-หนม','ขน-ม','ข-นม','','Có âm a đệm nhẹ.'],['สนุก có mấy âm tiết?','Hai','Một','Ba','','Đọc gần สะ-หนุก.'],['ตลาด có âm đệm nào?','a ngắn','uu dài','ai','','Đọc gần ตะ-หลาด.'],['Chọn cách viết đúng của từ “chợ”','ตลาด','ตะหลาด','ตลัด','','Cách gợi đọc không phải chính tả.']],
 13:[['Trong ปลา, cả hai phụ âm đầu có phát âm không?','Có','Không','','','ปล là cụm thật.'],['Trong จริง, chữ nào không phát âm riêng?','ร','จ','ง','ิ','จริง có cụm giả; ร không phát âm.'],['ทร trong ทราย thường đọc như âm nào?','/s/','/tr/','/k/','','ทร ใน ทราย thường đọc s.'],['Chọn từ có phụ âm kép thật','กวาง','จริง','ทราย','สร้าง','กว có cả k và w.'],['Chọn cụm phụ âm kép trong กราบ','กร','กา','รา','บ','กร là cụm đầu.']],
 14:[['Ký hiệu nào yêu cầu lặp lại từ?','ๆ','ฯ','์','็','ๆ là mai yamok.'],['Ký hiệu nào dùng viết tắt?','ฯ','ๆ','์','็','ฯ là paiyan noi.'],['Ký hiệu nào báo chữ câm?','์','็','ๆ','ฯ','์ đặt trên chữ không phát âm.'],['Dấu ็ trong เด็ก có phải dấu thanh không?','Không','Có','','','Dấu này thường giúp ghi nguyên âm ngắn.'],['ดี ๆ được đọc như thế nào?','ดี ดี','ดี một lần','Không đọc ดี','','ๆ lặp phần đứng trước.']],
 15:[['กรรม có âm cuối nào?','/m/','/n/','/r/','/k/','รร + ม tạo a ngắn và âm cuối m.'],['ร cuối trong อาหาร đọc như âm nào?','/n/','/r/','/l/','/m/','ร cuối quy về n.'],['สระ trong สระน้ำ nghĩa là gì?','Ao, hồ','Nguyên âm','Con sông','','Ở cụm สระน้ำ đọc sà.'],['สระ trong bài về chữ cái nghĩa là gì?','Nguyên âm','Ao, hồ','Phụ âm','','Đọc sà-rà khi nói nguyên âm.'],['บรรทุก chia nhịp đầu gần âm nào?','ban','bar','ba','','รร không có âm cuối riêng ở âm tiết đầu → an.']],
 16:[['ฤ trong ฤดู đọc gần âm nào?','รึ','ริ','เรอ','รือ','ฤดู đọc rɯ́-duu.'],['ฤ trong อังกฤษ đọc gần âm nào?','ริ','รึ','เรอ','รือ','กฤษ đọc gần krìt.'],['ฤ trong ฤกษ์ đọc gần âm nào?','เรอ','รึ','ริ','รือ','ฤกษ์ có nguyên âm ơ dài.'],['ฤๅ đọc gần âm nào?','รือ','ริ','รึ','เรอ','ฤๅ ghi ư dài.']],
 17:[['Trong วันนี้ฉันไปตลาด, cụm chỉ thời gian là?','วันนี้','ฉัน','ไป','ตลาด','วันนี้ là hôm nay.'],['Trong ฉันไปตลาด, từ chỉ hành động là?','ไป','ฉัน','ตลาด','','ไป là đi.'],['Tách đúng câu แม่ซื้อปลา','แม่ / ซื้อ / ปลา','แม่ซ / ื้อป / ลา','แม่ซื้อ / ป / ลา','','Mẹ / mua / cá.'],['Trong แม่ซื้อปลา, từ chỉ thứ được mua?','ปลา','แม่','ซื้อ','','ปลา là cá.'],['Chọn nghĩa của ฉันไปตลาด','Tôi đi chợ','Mẹ mua cá','Tôi ở nhà','','Tách ฉัน / ไป / ตลาด.']],
 18:[['Chọn chính tả “trái tim”','ใจ','ไจ','ใกล้','ไกล','ใจ dùng ใ; ghi nhớ theo nghĩa.'],['Chọn chính tả “gần”','ใกล้','ไกล','ใหม่','ไหม','ใกล้ dùng ใ và dấu ้.'],['Chọn chính tả “xa”','ไกล','ใกล้','ใจ','ใคร','ไกล dùng ไ.'],['Chọn chính tả “mới”','ใหม่','ไหม','ไหม่','ใหม','ใหม่ dùng ใ và dấu ่.'],['Chọn chính tả “trong”','ใน','ไน','ใย','ไป','ใน thuộc nhóm từ dùng ใ.'],['Hai nguyên âm ใ và ไ có âm gì?','ai','aa','ii','uu','Cùng ghi ai; phải nhớ chính tả theo từ.']],
 19:[['Trong cặp บ / ป, chữ có nét cao bên phải là?','ป','บ','','','ป có nét cao.'],['Chọn chữ có tên ko kai','ก','ถ','ภ','ข','ก là ko kai.'],['Chọn chữ có tên tho thung','ถ','ก','ภ','บ','ถ là tho thung.'],['Chọn chữ có tên pho samphao','ภ','ถ','ก','ป','ภ là pho samphao.'],['Chọn chữ có tên kho khai','ข','ช','บ','ป','ข là kho khai.'],['Chọn chữ có tên cho chang','ช','ข','บ','ป','ช là cho chang.']],
 20:[['Chữ nào thuộc nhóm trung?','ก','ข','ค','ง','ก trung.'],['Chọn nguyên âm dài đặt dưới','–ู','–ุ','–ิ','–ะ','–ู dài đặt dưới.'],['ชน kết thúc bằng âm nào?','/n/','/m/','/k/','/t/','น cuối đọc n.'],['ม้า có thanh nào?','Cao','Thấp','Ngang','Lên','ม thấp + ้ → cao.'],['หมา có thanh nào?','Lên','Ngang','Cao','Thấp','ห dẫn + âm sống dài → lên.'],['Chọn từ với ร không phát âm riêng','จริง','กราบ','ปลา','กวาง','จริง là cụm giả.'],['Ký hiệu lặp là?','ๆ','ฯ','์','็','ๆ đọc lặp từ trước.'],['Tách แม่พาฉันไปซื้อข้าว đúng','แม่ / พา / ฉัน / ไป / ซื้อ / ข้าว','แม่พา / ฉันไปซ / ื้อข้าว','แ / ม่ / พา / ฉันไป / ซื้อข้าว','','Mẹ dẫn tôi đi mua gạo.']]
 };
 let qs=(ruleSets[day]||[]).map(([p,a,b,c,d,why])=>masteryQ(p,a,[b,c,d].filter(Boolean),why,{kind:'Vận dụng',optionThai:/[ก-๙]/.test(a)}));
 return qs;
}
function masteryFinalSymbolBank(day){
 if(day===6)return masteryCardItems(day).map(c=>masteryQ('Chọn âm cuối của chữ này',c.name,shuffle(['k','t','p','ŋ','n','m','j','w']),c.tip,{th:c.th,item:c,kind:'Âm cuối'}));
 if(day===19)return [...'กถภขชบป'].map(g=>{let a=letters.find(x=>x.c===g);return masteryQ('Chọn chữ có vòng tương ứng với kiểu chữ trên',g,shuffle([...'กถภขชบป']),a.r,{th:g,modern:true,optionThai:true,kind:'Nhận diện phông chữ'})});
 return [];
}
function masteryRecognition(day){
 if(day<6)return [...shuffle(masteryEarlyBank(day)),...masteryRules(day)];
 return shuffle([...masteryRules(day),...masteryFinalSymbolBank(day)]);
}
function masteryListenBank(day){
 if(day<6){
  return shuffle(masteryEarlyBank(day).filter(q=>q.optionThai).map(q=>({...q,prompt:q.item.vowel?'Nghe âm mẫu, chọn nguyên âm':'Nghe tên chữ, chọn hình đúng',listen:true,th:q.item.th,kind:'Nghe và nhận diện'})));
 }
 let words=course[day].words.filter((w,i,arr)=>arr.findIndex(v=>v[0]===w[0])===i);
 if(day===10)words=[['กา','kaa','ngang'],['ก่า','kàa','thấp'],['ก้า','kâa','xuống'],['ก๊า','káa','cao'],['ก๋า','kǎa','lên']];
 if(day===18)return shuffle([['ใกล้','klâi','Gần'],['ไกล','klai','Xa'],['ใหม่','mài','Mới'],['ไหม','mǎi','Trợ từ hỏi']].map(([th,r,vi],i,arr)=>masteryQ('Nghe từ và chọn nghĩa (không đoán ใ / ไ chỉ từ âm)',vi,arr.map(v=>v[2]),th+' · '+r+' · '+vi,{th,audio:th,listen:true,kind:'Nghe hiểu'})));
 if(day===15)return [masteryQ('Nghe cụm từ và chọn nghĩa','Ao, hồ',['Nguyên âm','Nghiệp','Chở'],'สระน้ำ nghĩa là ao, hồ.',{th:'สระน้ำ',audio:'สระน้ำ',listen:true,kind:'Nghe hiểu'}),masteryQ('Nghe từ và chọn nghĩa','Nghiệp',['Ao, hồ','Nguyên âm','Chở'],'กรรม nghĩa là nghiệp.',{th:'กรรม',audio:'กรรม',listen:true,kind:'Nghe hiểu'}),masteryQ('Nghe từ và chọn nghĩa','Chở',['Ao, hồ','Nguyên âm','Nghiệp'],'บรรทุก nghĩa là chở.',{th:'บรรทุก',audio:'บรรทุก',listen:true,kind:'Nghe hiểu'})];
 return shuffle(words.map(([th,r,vi,why])=>masteryQ('Nghe và chọn chữ hoặc từ đã nghe',th,words.map(w=>w[0]),th+' · '+r+' · '+vi+(why?' · '+why:''),{th,audio:th,listen:true,optionThai:true,kind:'Nghe và nhận diện'})));
}
function masteryFinalBank(day){
 if(day<6){
  let early=masteryEarlyBank(day).filter(q=>q.kind==='Nhớ lại mặt chữ');
  return shuffle([...early,...masteryRules(day)]);
 }
 const rule=masteryRules(day),extra=masteryFinalSymbolBank(day);
 return shuffle([...rule,...extra]);
}
function masteryWriting(day){
 const cards=masteryCardItems(day);
 if(day<6)return cards.map(c=>({...c,clue:c.vowel?'Viết ký hiệu '+c.name+' trên chữ mẫu อ':'Viết chữ có tên '+c.name}));
 if(day===14)return [
  {id:masteryCardKey(day,'ๆ'),day,th:'ๆ',vi:'Ký hiệu lặp',clue:'Viết ký hiệu lặp từ',trace:'ๆ',audio:'ไม้ยมก'},
  {id:masteryCardKey(day,'ฯ'),day,th:'ฯ',vi:'Ký hiệu viết tắt',clue:'Viết ký hiệu viết tắt',trace:'ฯ',audio:'ไปยาลน้อย'},
  {id:masteryCardKey(day,'◌์'),day,th:'◌์',vi:'Ký hiệu câm',clue:'Viết ก và dấu câm ở trên',trace:'ก์',audio:'ทัณฑฆาต'},
  {id:masteryCardKey(day,'◌็'),day,th:'◌็',vi:'Dấu mai taikhu',clue:'Viết ก và dấu mai taikhu ở trên',trace:'ก็',audio:'ไม้ไต่คู้'}];
 if(day===18)return course[day].words.map(([th,rom,vi,why])=>({id:masteryCardKey(day,th),day,th,vi,clue:'Viết từ nghĩa là “'+vi+'” · '+rom,trace:th,audio:th,tip:why}));
 if(day===19)return [...'กถภขชบป'].map(g=>{let a=letters.find(x=>x.c===g);return {id:masteryCardKey(day,g),day,th:g,vi:a.r,clue:'Nhìn kiểu chữ không vòng và viết chữ có vòng',modern:true,trace:g,audio:a.s}});
 if(day===6)return cards.map(c=>({...c,clue:'Viết chữ đại diện cho âm cuối /'+c.name+'/'}));
 if(day===7)return course[day].words.map(([th,rom,vi,why])=>({id:masteryCardKey(day,th),day,th,vi,trace:th,audio:th,clue:'Viết từ mẫu “'+vi+'” · '+rom,tip:why}));
 if(day===10)return ['กา','ก่า','ก้า','ก๊า','ก๋า'].map((th,i)=>({id:masteryCardKey(day,th),day,th,trace:th,audio:th,vi:['Ngang','Thấp','Xuống','Cao','Lên'][i],clue:'Viết ก + า ở thanh '+['ngang','thấp','xuống','cao','lên'][i]}));
 return course[day].words.filter((w,i,arr)=>arr.findIndex(v=>v[0]===w[0])===i).slice(0,4).map(([th,rom,vi,why])=>({id:masteryCardKey(day,th),day,th,vi,trace:th,audio:th==='สระ'?'สระน้ำ':th,clue:'Viết từ/cụm từ “'+vi+'” · '+rom,tip:why}));
}
