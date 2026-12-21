// Independent sample conversations. A is learner (female default), B is partner (male default).
// Alternate Thai utterances are written per role rather than guessing particles.
const extraDialogueRecords = [
{title:'Đổi tiền tại sân bay',place:'Sân bay · Ngân hàng',question:0,lines:[
['A','ขอแลกเงินหน่อยค่ะ','ขอแลกเงินหน่อยครับ','Cho tôi đổi tiền ạ.','kho laek ngoen noi kha','kho laek ngoen noi khrap'],
['B','ต้องการแลกเท่าไหร่ครับ','ต้องการแลกเท่าไหร่คะ','Bạn muốn đổi bao nhiêu ạ?','tongkan laek thao rai khrap','tongkan laek thao rai kha'],
['A','หนึ่งร้อยดอลลาร์ค่ะ','หนึ่งร้อยดอลลาร์ครับ','Một trăm đô la ạ.','nueng roi donla kha','nueng roi donla khrap'],
['B','ขอดูหนังสือเดินทางหน่อยครับ','ขอดูหนังสือเดินทางหน่อยค่ะ','Cho tôi xem hộ chiếu ạ.','kho du nangsue doen thang noi khrap','kho du nangsue doen thang noi kha']]},
{title:'Mua vé tàu điện',place:'Giao thông',question:2,lines:[
['A','ไปสถานีสยามได้ยังไงคะ','ไปสถานีสยามได้ยังไงครับ','Đi đến ga Siam thế nào ạ?','pai sathani sayam dai yang ngai kha','pai sathani sayam dai yang ngai khrap'],
['B','ขึ้นรถไฟฟ้าสายนี้ครับ','ขึ้นรถไฟฟ้าสายนี้ค่ะ','Đi tuyến tàu điện này ạ.','khuen rotfaifa sai ni khrap','khuen rotfaifa sai ni kha'],
['A','ตั๋วราคาเท่าไหร่คะ','ตั๋วราคาเท่าไหร่ครับ','Vé giá bao nhiêu ạ?','tua rakha thao rai kha','tua rakha thao rai khrap'],
['B','สี่สิบบาทครับ','สี่สิบบาทค่ะ','Bốn mươi baht ạ.','si sip bat khrap','si sip bat kha']]},
{title:'Gọi taxi về khách sạn',place:'Giao thông',question:2,lines:[
['A','ไปโรงแรมนี้ค่ะ','ไปโรงแรมนี้ครับ','Đến khách sạn này ạ.','pai rongraem ni kha','pai rongraem ni khrap'],
['B','อยู่ไกลไหมครับ','อยู่ไกลไหมคะ','Có xa không ạ?','yu klai mai khrap','yu klai mai kha'],
['A','เปิดมิเตอร์ได้ไหมคะ','เปิดมิเตอร์ได้ไหมครับ','Có thể bật đồng hồ tính tiền không ạ?','poet mito dai mai kha','poet mito dai mai khrap'],
['B','ได้ครับ ขึ้นรถเลยครับ','ได้ค่ะ ขึ้นรถเลยค่ะ','Được ạ, mời lên xe.','dai khrap khuen rot loei khrap','dai kha khuen rot loei kha']]},
{title:'Chọn món không cay',place:'Nhà hàng',question:2,lines:[
['A','ขอดูเมนูหน่อยค่ะ','ขอดูเมนูหน่อยครับ','Cho tôi xem thực đơn ạ.','kho du menu noi kha','kho du menu noi khrap'],
['B','วันนี้มีข้าวผัดกับต้มยำครับ','วันนี้มีข้าวผัดกับต้มยำค่ะ','Hôm nay có cơm rang và tom yum ạ.','wanni mi khao phat kap tom yam khrap','wanni mi khao phat kap tom yam kha'],
['A','เอาข้าวผัด ไม่เผ็ดนะคะ','เอาข้าวผัด ไม่เผ็ดนะครับ','Cho tôi cơm rang, không cay nhé ạ.','ao khao phat mai phet na kha','ao khao phat mai phet na khrap'],
['B','ได้ครับ รอสักครู่ครับ','ได้ค่ะ รอสักครู่ค่ะ','Được ạ, vui lòng chờ một lát.','dai khrap ro sak khru khrap','dai kha ro sak khru kha']]},
{title:'Thử áo tại cửa hàng',place:'Mua sắm · Quần áo',question:0,lines:[
['A','ขอลองเสื้อตัวนี้ได้ไหมคะ','ขอลองเสื้อตัวนี้ได้ไหมครับ','Tôi thử chiếc áo này được không ạ?','kho long suea tua ni dai mai kha','kho long suea tua ni dai mai khrap'],
['B','ได้ครับ ห้องลองอยู่ทางซ้ายครับ','ได้ค่ะ ห้องลองอยู่ทางซ้ายค่ะ','Được ạ, phòng thử đồ ở bên trái.','dai khrap hong long yu thang sai khrap','dai kha hong long yu thang sai kha'],
['A','มีขนาดเล็กกว่านี้ไหมคะ','มีขนาดเล็กกว่านี้ไหมครับ','Có cỡ nhỏ hơn cái này không ạ?','mi khanat lek kwa ni mai kha','mi khanat lek kwa ni mai khrap'],
['B','มีครับ เดี๋ยวเอามาให้ครับ','มีค่ะ เดี๋ยวเอามาให้ค่ะ','Có ạ, tôi sẽ mang ra cho bạn.','mi khrap diao ao ma hai khrap','mi kha diao ao ma hai kha']]},
{title:'Hẹn lịch phỏng vấn',place:'Công việc',question:2,lines:[
['A','โทรมาเรื่องนัดสัมภาษณ์งานค่ะ','โทรมาเรื่องนัดสัมภาษณ์งานครับ','Tôi gọi về lịch phỏng vấn việc làm ạ.','tho ma rueang nat samphat ngan kha','tho ma rueang nat samphat ngan khrap'],
['B','วันจันทร์สะดวกไหมครับ','วันจันทร์สะดวกไหมคะ','Thứ hai bạn có tiện không ạ?','wan chan saduak mai khrap','wan chan saduak mai kha'],
['A','ขอเป็นวันอังคารได้ไหมคะ','ขอเป็นวันอังคารได้ไหมครับ','Có thể chuyển sang thứ ba không ạ?','kho pen wan angkhan dai mai kha','kho pen wan angkhan dai mai khrap'],
['B','ได้ครับ ตอนสิบโมงเช้า','ได้ค่ะ ตอนสิบโมงเช้า','Được ạ, lúc mười giờ sáng.','dai khrap ton sip mong chao','dai kha ton sip mong chao']]},
{title:'Ngày đầu tại công ty',place:'Văn phòng',question:0,lines:[
['A','วันนี้เป็นวันแรกที่มาทำงานค่ะ','วันนี้เป็นวันแรกที่มาทำงานครับ','Hôm nay là ngày đầu tiên tôi đi làm ở đây ạ.','wanni pen wan raek thi ma tham ngan kha','wanni pen wan raek thi ma tham ngan khrap'],
['B','ยินดีต้อนรับครับ','ยินดีต้อนรับค่ะ','Chào mừng bạn ạ.','yindi ton rap khrap','yindi ton rap kha'],
['A','โต๊ะทำงานอยู่ที่ไหนคะ','โต๊ะทำงานอยู่ที่ไหนครับ','Bàn làm việc ở đâu ạ?','to tham ngan yu thi nai kha','to tham ngan yu thi nai khrap'],
['B','อยู่ข้างหน้าต่างครับ','อยู่ข้างหน้าต่างค่ะ','Ở cạnh cửa sổ ạ.','yu khang na tang khrap','yu khang na tang kha']]},
{title:'Mở tài khoản ngân hàng',place:'Ngân hàng',question:0,lines:[
['A','อยากเปิดบัญชีออมทรัพย์ค่ะ','อยากเปิดบัญชีออมทรัพย์ครับ','Tôi muốn mở tài khoản tiết kiệm ạ.','yak poet banchi omsap kha','yak poet banchi omsap khrap'],
['B','มีหนังสือเดินทางไหมครับ','มีหนังสือเดินทางไหมคะ','Bạn có hộ chiếu không ạ?','mi nangsue doen thang mai khrap','mi nangsue doen thang mai kha'],
['A','มีค่ะ ต้องใช้เอกสารอะไรอีกคะ','มีครับ ต้องใช้เอกสารอะไรอีกครับ','Có ạ, cần thêm giấy tờ gì nữa ạ?','mi kha tong chai ekkasan arai ik kha','mi khrap tong chai ekkasan arai ik khrap'],
['B','ขอตรวจสอบข้อมูลก่อนครับ','ขอตรวจสอบข้อมูลก่อนค่ะ','Tôi xin kiểm tra thông tin trước ạ.','kho truat sop khomun kon khrap','kho truat sop khomun kon kha']]},
{title:'Hỏi về phí thẻ',place:'Ngân hàng',question:2,lines:[
['A','สนใจบัตรเครดิตค่ะ','สนใจบัตรเครดิตครับ','Tôi quan tâm đến thẻ tín dụng ạ.','son chai bat khredit kha','son chai bat khredit khrap'],
['B','อยากทราบข้อมูลอะไรครับ','อยากทราบข้อมูลอะไรคะ','Bạn muốn biết thông tin gì ạ?','yak sap khomun arai khrap','yak sap khomun arai kha'],
['A','มีค่าธรรมเนียมรายปีไหมคะ','มีค่าธรรมเนียมรายปีไหมครับ','Có phí thường niên không ạ?','mi kha thamniam rai pi mai kha','mi kha thamniam rai pi mai khrap'],
['B','ขึ้นอยู่กับประเภทบัตรครับ','ขึ้นอยู่กับประเภทบัตรค่ะ','Tùy loại thẻ ạ.','khuen yu kap praphet bat khrap','khuen yu kap praphet bat kha']]},
{title:'Hỏi lịch khám',place:'Sức khỏe',question:0,lines:[
['A','ขอนัดพบหมอค่ะ','ขอนัดพบหมอครับ','Tôi muốn đặt lịch gặp bác sĩ ạ.','kho nat phop mo kha','kho nat phop mo khrap'],
['B','มีอาการอะไรครับ','มีอาการอะไรคะ','Bạn có triệu chứng gì ạ?','mi akan arai khrap','mi akan arai kha'],
['A','ปวดหัวตั้งแต่เมื่อวานค่ะ','ปวดหัวตั้งแต่เมื่อวานครับ','Tôi đau đầu từ hôm qua ạ.','puat hua tangtae muea wan kha','puat hua tangtae muea wan khrap'],
['B','ขอชื่อกับเบอร์โทรหน่อยครับ','ขอชื่อกับเบอร์โทรหน่อยค่ะ','Cho tôi xin tên và số điện thoại ạ.','kho chue kap boe tho noi khrap','kho chue kap boe tho noi kha']]},
{title:'Nhờ sửa điều hòa',place:'Nhà ở · Khách sạn',question:0,lines:[
['A','แอร์ในห้องไม่เย็นค่ะ','แอร์ในห้องไม่เย็นครับ','Điều hòa trong phòng không mát ạ.','ae nai hong mai yen kha','ae nai hong mai yen khrap'],
['B','ห้องหมายเลขอะไรครับ','ห้องหมายเลขอะไรคะ','Phòng số mấy ạ?','hong mai lek arai khrap','hong mai lek arai kha'],
['A','ห้องสองศูนย์ห้าค่ะ','ห้องสองศูนย์ห้าครับ','Phòng 205 ạ.','hong song sun ha kha','hong song sun ha khrap'],
['B','จะส่งช่างไปดูครับ','จะส่งช่างไปดูค่ะ','Tôi sẽ cử thợ đến kiểm tra ạ.','cha song chang pai du khrap','cha song chang pai du kha']]},
{title:'Xin mật khẩu Wi-Fi',place:'Quán cà phê · Công nghệ',question:0,lines:[
['A','ขอรหัสไวไฟหน่อยค่ะ','ขอรหัสไวไฟหน่อยครับ','Cho tôi xin mật khẩu Wi-Fi ạ.','kho rahat waifai noi kha','kho rahat waifai noi khrap'],
['B','อยู่บนใบเสร็จครับ','อยู่บนใบเสร็จค่ะ','Có trên hóa đơn ạ.','yu bon baiset khrap','yu bon baiset kha'],
['A','มีปลั๊กไฟตรงไหนบ้างคะ','มีปลั๊กไฟตรงไหนบ้างครับ','Có ổ cắm điện ở những chỗ nào ạ?','mi plak fai trong nai bang kha','mi plak fai trong nai bang khrap'],
['B','ตรงโต๊ะข้างหน้าต่างครับ','ตรงโต๊ะข้างหน้าต่างค่ะ','Ở bàn cạnh cửa sổ ạ.','trong to khang na tang khrap','trong to khang na tang kha']]},
{title:'Hẹn bạn đi xem phim',place:'Bạn bè · Giải trí',casual:true,question:2,lines:[
['A','เย็นนี้ว่างไหม','เย็นนี้ว่างไหม','Tối nay rảnh không?','yen ni wang mai','yen ni wang mai'],
['B','ว่าง มีอะไรเหรอ','ว่าง มีอะไรเหรอ','Rảnh, có chuyện gì vậy?','wang mi arai roe','wang mi arai roe'],
['A','ไปดูหนังกันไหม','ไปดูหนังกันไหม','Đi xem phim cùng nhau không?','pai du nang kan mai','pai du nang kan mai'],
['B','ไปสิ เจอกันหกโมงเย็นนะ','ไปสิ เจอกันหกโมงเย็นนะ','Đi chứ, gặp nhau lúc sáu giờ tối nhé.','pai si choe kan hok mong yen na','pai si choe kan hok mong yen na']]},
{title:'Nhờ nói chậm hơn',place:'Học tiếng Thái',question:2,lines:[
['A','เพิ่งเริ่มเรียนภาษาไทยค่ะ','เพิ่งเริ่มเรียนภาษาไทยครับ','Tôi mới bắt đầu học tiếng Thái ạ.','phoeng roem rian phasa thai kha','phoeng roem rian phasa thai khrap'],
['B','พูดภาษาไทยได้ดีนะครับ','พูดภาษาไทยได้ดีนะคะ','Bạn nói tiếng Thái khá tốt đấy ạ.','phut phasa thai dai di na khrap','phut phasa thai dai di na kha'],
['A','ช่วยพูดช้า ๆ หน่อยได้ไหมคะ','ช่วยพูดช้า ๆ หน่อยได้ไหมครับ','Bạn có thể nói chậm hơn một chút được không ạ?','chuai phut cha cha noi dai mai kha','chuai phut cha cha noi dai mai khrap'],
['B','ได้เลยครับ','ได้เลยค่ะ','Được chứ ạ.','dai loei khrap','dai loei kha']]},
{title:'Hỏi đường khi trời mưa',place:'Thời tiết · Đi lại',question:2,lines:[
['A','ฝนตกหนักจังเลยค่ะ','ฝนตกหนักจังเลยครับ','Mưa to quá ạ.','fon tok nak chang loei kha','fon tok nak chang loei khrap'],
['B','มีร่มไหมครับ','มีร่มไหมคะ','Bạn có ô không ạ?','mi rom mai khrap','mi rom mai kha'],
['A','มีร้านขายร่มแถวนี้ไหมคะ','มีร้านขายร่มแถวนี้ไหมครับ','Quanh đây có cửa hàng bán ô không ạ?','mi ran khai rom thaeo ni mai kha','mi ran khai rom thaeo ni mai khrap'],
['B','มีครับ อยู่ตรงหัวมุมถนน','มีค่ะ อยู่ตรงหัวมุมถนน','Có ạ, ở ngay góc đường.','mi khrap yu trong hua mum thanon','mi kha yu trong hua mum thanon']]},
{title:'Mua SIM điện thoại',place:'Du lịch · Công nghệ',question:0,lines:[
['A','อยากซื้อซิมสำหรับนักท่องเที่ยวค่ะ','อยากซื้อซิมสำหรับนักท่องเที่ยวครับ','Tôi muốn mua SIM dành cho khách du lịch ạ.','yak sue sim samrap nak thong thiao kha','yak sue sim samrap nak thong thiao khrap'],
['B','อยู่เมืองไทยกี่วันครับ','อยู่เมืองไทยกี่วันคะ','Bạn ở Thái Lan bao nhiêu ngày ạ?','yu mueang thai ki wan khrap','yu mueang thai ki wan kha'],
['A','เจ็ดวันค่ะ ใช้อินเทอร์เน็ตได้ไหมคะ','เจ็ดวันครับ ใช้อินเทอร์เน็ตได้ไหมครับ','Bảy ngày ạ, có dùng Internet được không ạ?','chet wan kha chai inthoenet dai mai kha','chet wan khrap chai inthoenet dai mai khrap'],
['B','ได้ครับ มีหลายแพ็กเกจ','ได้ค่ะ มีหลายแพ็กเกจ','Được ạ, có nhiều gói cước.','dai khrap mi lai phaekket','dai kha mi lai phaekket']]}
];
function extraDialogFor(record,style){
 const male=style==='male';
 const lines=record.lines.map(([who,f,m,vi,fr,mr])=>({who,th:male?m:f,vi,reading:male?mr:fr,speaker:record.casual?(who==='A'?'Bạn · thân mật':'Bạn bè · thân mật'):(who==='A'?'Bạn · ':'Đối phương · ')+(male?(who==='A'?'Nam':'Nữ'):(who==='A'?'Nữ':'Nam'))}));
 const correct=lines[record.question],wrong=lines.filter((_,j)=>j!==record.question).slice(0,2);
 return {title:record.title,place:record.place,casual:!!record.casual,lines,q:'Chọn câu có nghĩa: “'+correct.vi+'”',a:[correct.th,...wrong.map(l=>l.th)],ex:correct.th+' = '+correct.vi};
}
// Additional sentence-building patterns. Each has exactly three correctly segmented examples.
const extraGrammarRecords=[
{title:'Đề nghị giúp đỡ',rule:'ช่วย + động từ + หน่อย',note:'Dùng ช่วย và หน่อย để lời nhờ nhẹ nhàng hơn. Thêm ได้ไหม nếu hỏi người kia có thể giúp hay không.',pairs:[['ช่วย พูด ช้า ๆ หน่อย','Vui lòng nói chậm một chút'],['ช่วย เปิด ประตู หน่อย','Vui lòng mở cửa giúp'],['ช่วย ถ่ายรูป ให้ หน่อย','Vui lòng chụp ảnh giúp tôi']],readings:['chuai phut cha cha noi','chuai poet pratu noi','chuai thai rup hai noi'],q:'Từ nào đặt ở đầu lời nhờ giúp?',a:['ช่วย','แล้ว','เมื่อวาน'],ex:'ช่วย có nghĩa là giúp; หน่อย làm lời nhờ nhẹ nhàng hơn.'},
{title:'Hỏi số lượng và giá',rule:'กี่ + loại từ · เท่าไหร่',note:'กี่ đứng trước loại từ hoặc đơn vị đếm. เท่าไหร่ hỏi mức giá hoặc số lượng chưa xác định.',pairs:[['ราคา เท่าไหร่','Giá bao nhiêu?'],['คุณ มี พี่น้อง กี่ คน','Bạn có mấy anh chị em?'],['คุณ จะ อยู่ กี่ วัน','Bạn sẽ ở mấy ngày?']],readings:['rakha thao rai','khun mi phi nong ki khon','khun cha yu ki wan'],q:'Hỏi “mấy ngày” dùng cụm nào?',a:['กี่วัน','วันไหน','ทุกวัน'],ex:'กี่วัน = bao nhiêu ngày.'},
{title:'Vị trí và nơi chốn',rule:'อยู่ + vị trí + địa điểm',note:'อยู่ nói về vị trí. บน là trên, ใต้ là dưới, ใน là trong; ข้าง là bên cạnh.',pairs:[['โทรศัพท์ อยู่ บน โต๊ะ','Điện thoại ở trên bàn'],['แมว อยู่ ใต้ เตียง','Mèo ở dưới giường'],['ธนาคาร อยู่ ข้าง โรงแรม','Ngân hàng ở cạnh khách sạn']],readings:['thorasap yu bon to','maeo yu tai tiang','thanakhan yu khang rongraem'],q:'“Dưới giường” là gì?',a:['ใต้เตียง','บนโต๊ะ','ข้างโรงแรม'],ex:'ใต้ = dưới và เตียง = giường.'},
{title:'So sánh hơn và nhất',rule:'Tính từ + กว่า · ที่สุด',note:'Dùng กว่า để so sánh hơn và ที่สุด sau tính từ để nói mức cao nhất.',pairs:[['ห้อง นี้ ใหญ่ กว่า','Phòng này lớn hơn'],['ร้าน นี้ ถูก กว่า ร้าน นั้น','Cửa hàng này rẻ hơn cửa hàng kia'],['ฉัน ชอบ เพลง นี้ ที่สุด','Tôi thích bài hát này nhất']],readings:['hong ni yai kwa','ran ni thuk kwa ran nan','chan chop phleng ni thi sut'],q:'Từ nào diễn đạt “nhất”?',a:['ที่สุด','กว่า','นิดหน่อย'],ex:'ที่สุด đứng sau tính từ hoặc cụm miêu tả để chỉ mức cao nhất.'},
{title:'Tần suất và thói quen',rule:'Động từ + từ chỉ tần suất',note:'บ่อย (thường xuyên), ทุกวัน (mỗi ngày) thường đặt sau hành động; ไม่เคย (chưa từng) đặt trước động từ.',pairs:[['ฉัน เรียน ภาษาไทย ทุกวัน','Tôi học tiếng Thái mỗi ngày'],['เขา ไป ตลาด บ่อย','Anh ấy thường đi chợ'],['ฉัน ไม่เคย ไป เชียงใหม่','Tôi chưa từng đi Chiang Mai']],readings:['chan rian phasa thai thuk wan','khao pai talat boi','chan mai khoei pai chiang mai'],q:'Từ nào nghĩa là “chưa từng”?',a:['ไม่เคย','บ่อย','ทุกวัน'],ex:'ไม่เคย + động từ diễn tả chưa từng làm việc đó.'},
{title:'Xin phép và hỏi khả năng',rule:'ขอ + hành động + ได้ไหม',note:'Mẫu câu xin phép làm một việc: ขอ…ได้ไหม. Nếu nói sẽ làm hay có thể làm, dùng cấu trúc đã học với ได้.',pairs:[['ขอ นั่ง ตรงนี้ ได้ ไหม','Tôi có thể ngồi đây không?'],['ขอ ลอง เสื้อ ตัวนี้ ได้ ไหม','Tôi có thể thử chiếc áo này không?'],['ขอ ใช้ โทรศัพท์ ได้ ไหม','Tôi có thể dùng điện thoại không?']],readings:['kho nang trong ni dai mai','kho long suea tua ni dai mai','kho chai thorasap dai mai'],q:'Mẫu nào phù hợp để xin phép?',a:['ขอ…ได้ไหม','ไม่เคย…','กำลัง…'],ex:'ขอ…ได้ไหม = xin phép làm… được không?'},
{title:'Chỉ định đồ vật',rule:'Danh từ + loại từ + นี้ / นั้น',note:'นี้ nghĩa là này, นั้น nghĩa là kia. Khi có loại từ, đặt từ chỉ định sau loại từ như เสื้อ ตัว นี้.',pairs:[['เสื้อ ตัว นี้ สวย','Chiếc áo này đẹp'],['หนังสือ เล่ม นั้น แพง','Quyển sách kia đắt'],['กระเป๋า ใบ นี้ หนัก','Chiếc túi này nặng']],readings:['suea tua ni suai','nangsue lem nan phaeng','krapao bai ni nak'],q:'Từ nào dùng chỉ vật ở gần, “này”?',a:['นี้','นั้น','โน้น'],ex:'นี้ = này; นั้น = kia trong cách phân biệt cơ bản.'},
{title:'Mốc thời gian và thời lượng',rule:'ตั้งแต่… · เป็นเวลา… · ก่อน…',note:'ตั้งแต่ nêu mốc bắt đầu; เป็นเวลา diễn tả khoảng thời lượng; ก่อน nêu sự việc diễn ra trước.',pairs:[['ฉัน รอ ตั้งแต่ เช้า','Tôi đã chờ từ sáng'],['เรา เรียน เป็นเวลา สอง ชั่วโมง','Chúng tôi học trong hai tiếng'],['เขา มา ก่อน เที่ยง','Anh ấy đến trước buổi trưa']],readings:['chan ro tangtae chao','rao rian pen wela song chuamong','khao ma kon thiang'],q:'Cụm “hai tiếng” là gì?',a:['สองชั่วโมง','สองนาที','สองวัน'],ex:'ชั่วโมง = giờ (đơn vị thời lượng).'}
];
