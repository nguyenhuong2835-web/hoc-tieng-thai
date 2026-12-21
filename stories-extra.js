// Additional original interactive stories. Each question has an explicit best choice and explanation.
storyCatalog.push(
{id:'airport-gate',title:'Tìm đúng cửa lên máy bay',topic:'Sân bay',emoji:'✈️',partner:'Nhân viên sân bay',intro:'Bạn đã làm thủ tục xong nhưng chưa biết cửa lên máy bay. Hãy hỏi nhân viên để đến đúng nơi.',ending:'Bạn tìm được cửa số 12 và tới kịp giờ lên máy bay.',steps:[
 replyStep('Bạn đưa thẻ lên máy bay cho nhân viên.',[],'Hãy hỏi cửa lên máy bay ở đâu.',[
 replyOption('ประตูขึ้นเครื่องอยู่ที่ไหนคะ','ประตูขึ้นเครื่องอยู่ที่ไหนครับ','Cửa lên máy bay ở đâu ạ?'),
 replyOption('ร้านกาแฟอยู่ที่ไหนคะ','ร้านกาแฟอยู่ที่ไหนครับ','Quán cà phê ở đâu ạ?'),
 replyOption('กระเป๋าราคาเท่าไหร่คะ','กระเป๋าราคาเท่าไหร่ครับ','Túi giá bao nhiêu ạ?')],'ประตูขึ้นเครื่อง = cửa lên máy bay.'),
 meaningStep('Nhân viên chỉ vào bảng thông tin.',[otherLine('ประตูสิบสองค่ะ','ประตูสิบสองครับ','Cửa số mười hai ạ.')],'Bạn cần đến cửa số mấy?',['12','20','2'],'สิบสอง = mười hai.'),
 replyStep('Bạn muốn biết giờ bắt đầu lên máy bay.',[],'Hãy hỏi mấy giờ lên máy bay.',[
 replyOption('ขึ้นเครื่องกี่โมงคะ','ขึ้นเครื่องกี่โมงครับ','Mấy giờ lên máy bay ạ?'),
 replyOption('วันนี้วันอะไรคะ','วันนี้วันอะไรครับ','Hôm nay là thứ mấy ạ?'),
 replyOption('อยู่เมืองไทยกี่วันคะ','อยู่เมืองไทยกี่วันครับ','Ở Thái Lan mấy ngày ạ?')],'กี่โมง = mấy giờ.'),
 meaningStep('Nhân viên xem giờ trên thẻ.',[otherLine('ขึ้นเครื่องตอนบ่ายสามโมงค่ะ','ขึ้นเครื่องตอนบ่ายสามโมงครับ','Lên máy bay lúc ba giờ chiều ạ.')],'Giờ lên máy bay là khi nào?',['15:00','03:00','13:00'],'บ่ายสามโมง = ba giờ chiều.')]},
{id:'bank-transfer',title:'Kiểm tra giao dịch chuyển tiền',topic:'Ngân hàng',emoji:'🏦',partner:'Nhân viên ngân hàng',intro:'Bạn cần kiểm tra một giao dịch chuyển tiền trong ứng dụng ngân hàng. Hãy diễn đạt vấn đề bằng tiếng Thái.',ending:'Nhân viên đã hiểu vấn đề và hướng dẫn bạn kiểm tra thông tin giao dịch.',steps:[
 replyStep('Nhân viên hỏi bạn cần hỗ trợ gì.',[otherLine('ให้ช่วยอะไรคะ','ให้ช่วยอะไรครับ','Bạn cần giúp gì ạ?')],'Bạn muốn kiểm tra giao dịch chuyển tiền.',[
 replyOption('ขอตรวจสอบรายการโอนเงินค่ะ','ขอตรวจสอบรายการโอนเงินครับ','Tôi muốn kiểm tra giao dịch chuyển tiền ạ.'),
 replyOption('ขอแลกเงินค่ะ','ขอแลกเงินครับ','Tôi muốn đổi tiền ạ.'),
 replyOption('ขอเปิดบัญชีค่ะ','ขอเปิดบัญชีครับ','Tôi muốn mở tài khoản ạ.')],'รายการโอนเงิน = giao dịch chuyển tiền.'),
 meaningStep('Nhân viên hỏi thời điểm giao dịch.',[otherLine('โอนเงินเมื่อไหร่คะ','โอนเงินเมื่อไหร่ครับ','Bạn chuyển tiền khi nào ạ?')],'Nhân viên hỏi điều gì?',['Thời điểm chuyển tiền','Số tiền muốn vay','Địa chỉ nhà'],'เมื่อไหร่ = khi nào.'),
 replyStep('Bạn đã chuyển tiền hôm qua.',[],'Hãy trả lời đúng thời điểm.',[
 replyOption('เมื่อวานค่ะ','เมื่อวานครับ','Hôm qua ạ.'),
 replyOption('พรุ่งนี้ค่ะ','พรุ่งนี้ครับ','Ngày mai ạ.'),
 replyOption('อาทิตย์หน้าค่ะ','อาทิตย์หน้าครับ','Tuần sau ạ.')],'เมื่อวาน = hôm qua.'),
 meaningStep('Nhân viên đề nghị xem thông tin.',[otherLine('ขอดูหลักฐานการโอนเงินหน่อยค่ะ','ขอดูหลักฐานการโอนเงินหน่อยครับ','Cho tôi xem chứng từ chuyển tiền ạ.')],'Nhân viên muốn xem gì?',['Chứng từ chuyển tiền','Thẻ lên máy bay','Thực đơn'],'หลักฐาน = chứng từ, bằng chứng.')]},
{id:'office-meeting',title:'Cuộc họp bị dời giờ',topic:'Công việc',emoji:'💼',partner:'Đồng nghiệp',intro:'Đồng nghiệp báo lịch họp thay đổi. Bạn cần xác nhận thời gian và chuẩn bị tài liệu.',ending:'Bạn đã xác nhận giờ họp mới và biết phải mang theo báo cáo.',steps:[
 meaningStep('Đồng nghiệp báo tin.',[otherLine('ประชุมเลื่อนไปบ่ายสองโมงค่ะ','ประชุมเลื่อนไปบ่ายสองโมงครับ','Cuộc họp dời sang hai giờ chiều ạ.')],'Cuộc họp được dời đến mấy giờ?',['14:00','02:00','12:00'],'เลื่อน = dời; บ่ายสองโมง = hai giờ chiều.'),
 replyStep('Bạn chưa biết phòng họp.',[],'Hãy hỏi cuộc họp diễn ra ở đâu.',[
 replyOption('ประชุมที่ไหนคะ','ประชุมที่ไหนครับ','Họp ở đâu ạ?'),
 replyOption('ประชุมกี่คนคะ','ประชุมกี่คนครับ','Họp bao nhiêu người ạ?'),
 replyOption('วันนี้วันอะไรคะ','วันนี้วันอะไรครับ','Hôm nay thứ mấy ạ?')],'ที่ไหน = ở đâu.'),
 meaningStep('Đồng nghiệp trả lời.',[otherLine('ห้องประชุมชั้นสามค่ะ เอารายงานมาด้วยนะคะ','ห้องประชุมชั้นสามครับ เอารายงานมาด้วยนะครับ','Phòng họp tầng ba ạ. Nhớ mang báo cáo theo nhé.')],'Cần mang theo thứ gì?',['Bản báo cáo','Vali','Đồ ăn'],'รายงาน = báo cáo.'),
 replyStep('Bạn muốn xác nhận đã hiểu.',[],'Hãy đáp lại lịch sự.',[
 replyOption('เข้าใจแล้วค่ะ ขอบคุณค่ะ','เข้าใจแล้วครับ ขอบคุณครับ','Tôi hiểu rồi ạ, cảm ơn.'),
 replyOption('ไม่รู้ค่ะ','ไม่รู้ครับ','Tôi không biết ạ.'),
 replyOption('ไม่เป็นไรค่ะ','ไม่เป็นไรครับ','Không sao ạ.')],'เข้าใจแล้ว = đã hiểu rồi.')]},
{id:'rain-plan',title:'Đổi kế hoạch vì trời mưa',topic:'Thời tiết · Bạn bè',emoji:'🌧️',partner:'Bạn thân',casual:true,intro:'Hai bạn định đi dạo công viên, nhưng trời đang mưa. Cùng quyết định hoạt động khác nhé.',ending:'Hai bạn đổi kế hoạch sang xem phim và gặp nhau tại rạp.',steps:[
 meaningStep('Bạn thân nhắn tin.',[otherLine('ฝนตกหนักมาก ไปสวนสาธารณะไม่ได้แล้ว','ฝนตกหนักมาก ไปสวนสาธารณะไม่ได้แล้ว','Mưa rất to, không đi công viên được nữa rồi.')],'Vì sao không đi công viên?',['Mưa to','Trời quá nóng','Công viên đóng cửa'],'ฝนตกหนัก = mưa to.'),
 replyStep('Bạn muốn đề xuất xem phim.',[],'Hãy rủ bạn đi xem phim.',[
 replyOption('ไปดูหนังกันไหม','ไปดูหนังกันไหม','Đi xem phim cùng nhau không?'),
 replyOption('ไปเดินเล่นกลางฝนไหม','ไปเดินเล่นกลางฝนไหม','Đi dạo dưới mưa không?'),
 replyOption('กลับบ้านกันไหม','กลับบ้านกันไหม','Về nhà cùng nhau không?')],'ดูหนัง = xem phim.'),
 meaningStep('Bạn ấy đồng ý.',[otherLine('ได้เลย เจอกันที่โรงหนังตอนห้าโมงเย็นนะ','ได้เลย เจอกันที่โรงหนังตอนห้าโมงเย็นนะ','Được luôn, gặp ở rạp lúc năm giờ chiều nhé.')],'Hai bạn sẽ gặp ở đâu?',['Rạp phim','Công viên','Nhà ga'],'โรงหนัง = rạp phim.')]},
{id:'apartment',title:'Xem căn hộ thuê',topic:'Nhà ở',emoji:'🏠',partner:'Chủ nhà',intro:'Bạn muốn xem căn hộ có phòng ngủ riêng và hỏi giá thuê theo tháng.',ending:'Bạn đã hỏi được giá thuê và biết căn hộ có điều hòa.',steps:[
 replyStep('Chủ nhà hỏi bạn cần loại phòng nào.',[otherLine('สนใจห้องแบบไหนคะ','สนใจห้องแบบไหนครับ','Bạn quan tâm kiểu phòng nào ạ?')],'Bạn cần căn hộ có một phòng ngủ.',[
 replyOption('อยากได้ห้องที่มีหนึ่งห้องนอนค่ะ','อยากได้ห้องที่มีหนึ่งห้องนอนครับ','Tôi muốn căn có một phòng ngủ ạ.'),
 replyOption('อยากได้ตั๋วรถไฟค่ะ','อยากได้ตั๋วรถไฟครับ','Tôi muốn vé tàu ạ.'),
 replyOption('อยากได้เสื้อตัวนี้ค่ะ','อยากได้เสื้อตัวนี้ครับ','Tôi muốn chiếc áo này ạ.')],'ห้องนอน = phòng ngủ.'),
 replyStep('Bạn đang cân nhắc ngân sách.',[],'Hãy hỏi giá thuê một tháng.',[
 replyOption('ค่าเช่าเดือนละเท่าไหร่คะ','ค่าเช่าเดือนละเท่าไหร่ครับ','Tiền thuê mỗi tháng bao nhiêu ạ?'),
 replyOption('ห้องน้ำอยู่ที่ไหนคะ','ห้องน้ำอยู่ที่ไหนครับ','Nhà vệ sinh ở đâu ạ?'),
 replyOption('เปิดกี่โมงคะ','เปิดกี่โมงครับ','Mở cửa mấy giờ ạ?')],'ค่าเช่า = tiền thuê; เดือนละ = mỗi tháng.'),
 meaningStep('Chủ nhà báo giá.',[otherLine('เดือนละแปดพันบาทค่ะ','เดือนละแปดพันบาทครับ','Tám nghìn baht mỗi tháng ạ.')],'Tiền thuê là bao nhiêu?',['8.000 baht/tháng','800 baht/tháng','18.000 baht/tháng'],'แปดพัน = tám nghìn.'),
 meaningStep('Chủ nhà nói thêm về đồ đạc.',[otherLine('มีแอร์กับตู้เย็นด้วยค่ะ','มีแอร์กับตู้เย็นด้วยครับ','Có cả điều hòa và tủ lạnh ạ.')],'Căn hộ có đồ gì?',['Điều hòa và tủ lạnh','Máy ảnh và điện thoại','Bàn ghế và vali'],'แอร์ = điều hòa; ตู้เย็น = tủ lạnh.')]},
{id:'delivery',title:'Nhận một kiện hàng',topic:'Mua sắm online',emoji:'📦',partner:'Người giao hàng',intro:'Nhân viên giao hàng gọi điện vì chưa tìm thấy nhà. Bạn hướng dẫn và xác nhận đã nhận hàng.',ending:'Người giao hàng đến đúng địa điểm và bạn nhận được kiện hàng.',steps:[
 meaningStep('Người giao hàng gọi tới.',[otherLine('ตอนนี้อยู่หน้าตึกแล้วค่ะ','ตอนนี้อยู่หน้าตึกแล้วครับ','Bây giờ tôi đã ở trước tòa nhà ạ.')],'Người giao hàng đang ở đâu?',['Trước tòa nhà','Trong nhà bạn','Ở sân bay'],'หน้าตึก = trước tòa nhà.'),
 replyStep('Bạn muốn họ chờ ở sảnh.',[],'Hãy nhờ chờ một chút.',[
 replyOption('รอสักครู่ที่ล็อบบี้นะคะ','รอสักครู่ที่ล็อบบี้นะครับ','Chờ một lát ở sảnh nhé ạ.'),
 replyOption('เลี้ยวซ้ายเลยค่ะ','เลี้ยวซ้ายเลยครับ','Rẽ trái ngay ạ.'),
 replyOption('กลับบ้านได้เลยค่ะ','กลับบ้านได้เลยครับ','Về nhà được rồi ạ.')],'รอสักครู่ = chờ một lát.'),
 meaningStep('Nhân viên đưa kiện hàng.',[otherLine('ขอให้เซ็นรับของตรงนี้ค่ะ','ขอให้เซ็นรับของตรงนี้ครับ','Vui lòng ký nhận hàng tại đây ạ.')],'Bạn được yêu cầu làm gì?',['Ký nhận hàng','Mở tài khoản','Đổi tiền'],'เซ็นรับของ = ký nhận hàng.'),
 replyStep('Bạn đã nhận hàng.',[],'Hãy cảm ơn nhân viên.',[
 replyOption('ได้รับของแล้วค่ะ ขอบคุณค่ะ','ได้รับของแล้วครับ ขอบคุณครับ','Tôi nhận được hàng rồi ạ, cảm ơn.'),
 replyOption('หาไม่เจอค่ะ','หาไม่เจอครับ','Tôi tìm không thấy ạ.'),
 replyOption('ไม่เอาค่ะ','ไม่เอาครับ','Tôi không lấy ạ.')],'ได้รับของแล้ว = đã nhận hàng.')]},
{id:'photo',title:'Nhờ chụp ảnh du lịch',topic:'Du lịch · Sở thích',emoji:'📷',partner:'Khách du lịch',intro:'Bạn đang tham quan và muốn nhờ một người chụp ảnh cho mình. Hãy nói thật lịch sự.',ending:'Bạn có một bức ảnh đẹp làm kỷ niệm chuyến đi.',steps:[
 replyStep('Bạn muốn nhờ một người đi ngang qua.',[],'Hãy nhờ chụp ảnh cho mình.',[
 replyOption('ช่วยถ่ายรูปให้หน่อยได้ไหมคะ','ช่วยถ่ายรูปให้หน่อยได้ไหมครับ','Bạn chụp ảnh giúp tôi được không ạ?'),
 replyOption('ขอดูเมนูหน่อยค่ะ','ขอดูเมนูหน่อยครับ','Cho tôi xem thực đơn ạ.'),
 replyOption('ช่วยเรียกแท็กซี่ให้หน่อยค่ะ','ช่วยเรียกแท็กซี่ให้หน่อยครับ','Gọi taxi giúp tôi ạ.')],'ถ่ายรูปให้ = chụp ảnh cho ai.'),
 meaningStep('Người đó đồng ý và hỏi cách chụp.',[otherLine('ถ่ายแนวตั้งหรือแนวนอนคะ','ถ่ายแนวตั้งหรือแนวนอนครับ','Chụp dọc hay ngang ạ?')],'Người đó hỏi về điều gì?',['Hướng chụp ảnh','Giá máy ảnh','Thời tiết'],'แนวตั้ง = hướng dọc; แนวนอน = hướng ngang.'),
 replyStep('Bạn muốn ảnh chụp dọc.',[],'Chọn câu trả lời phù hợp.',[
 replyOption('แนวตั้งค่ะ ขอบคุณค่ะ','แนวตั้งครับ ขอบคุณครับ','Chụp dọc ạ, cảm ơn.'),
 replyOption('แนวนอนค่ะ','แนวนอนครับ','Chụp ngang ạ.'),
 replyOption('ไม่ต้องค่ะ','ไม่ต้องครับ','Không cần ạ.')],'แนวตั้ง = khung dọc.')]}
);
