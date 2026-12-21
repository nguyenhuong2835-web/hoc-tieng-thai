const letters=`ก ไก่ ko kai Gà
ข ไข่ kho khai Trứng
ฃ ขวด kho khuat Chai
ค ควาย kho khwai Trâu
ฅ คน kho khon Người
ฆ ระฆัง kho rakhang Chuông
ง งู ngo ngu Rắn
จ จาน cho chan Đĩa
ฉ ฉิ่ง cho ching Chũm chọe
ช ช้าง cho chang Voi
ซ โซ่ so so Dây xích
ฌ เฌอ cho choe Cây
ญ หญิง yo ying Phụ nữ
ฎ ชฎา do chada Mũ chóp
ฏ ปฏัก to patak Gậy thúc bò
ฐ ฐาน tho than Bệ đỡ
ฑ มณโฑ tho montho Nàng Montho
ฒ ผู้เฒ่า tho phuthao Người cao tuổi
ณ เณร no nen Chú tiểu
ด เด็ก do dek Trẻ em
ต เต่า to tao Rùa
ถ ถุง tho thung Túi
ท ทหาร tho thahan Người lính
ธ ธง tho thong Lá cờ
น หนู no nu Chuột
บ ใบไม้ bo baimai Lá cây
ป ปลา po pla Cá
ผ ผึ้ง pho phueng Ong
ฝ ฝา fo fa Nắp
พ พาน pho phan Khay có chân
ฟ ฟัน fo fan Răng
ภ สำเภา pho samphao Thuyền buồm
ม ม้า mo ma Ngựa
ย ยักษ์ yo yak Quỷ khổng lồ
ร เรือ ro ruea Thuyền
ล ลิง lo ling Khỉ
ว แหวน wo waen Nhẫn
ศ ศาลา so sala Nhà nghỉ chân
ษ ฤๅษี so ruesi Ẩn sĩ
ส เสือ so suea Hổ
ห หีบ ho hip Rương
ฬ จุฬา lo chula Diều sao
อ อ่าง o ang Chậu
ฮ นกฮูก ho nokhuk Cú mèo`.split('\n').map(row=>{let [c,w,a,b,...m]=row.split(' ');return {c,w,r:a+' '+b,m:m.join(' '),k:'กจฎฏดตบปอ'.includes(c)?1:'ขฃฉฐถผฝศษสห'.includes(c)?2:3,s:c+'อ '+w}})
const vowels=`–ะ กะ a Ước lượng
–า กา aa Quạ
–ิ กิน i Ăn
–ี ดี ii Tốt
–ึ ตึก ư Tòa nhà
–ือ มือ ưư Tay
–ุ ลุง u Bác trai
–ู ปู uu Cua
เ–ะ เตะ ê Đá chân
เ– เท êê Rót
แ–ะ แกะ e Cừu
แ– แม่ ee Mẹ
โ–ะ โต๊ะ ô Bàn
โ– โต ôô Lớn
เ–าะ เกาะ o Đảo
–อ พอ oo Đủ
เ–อะ เยอะ ơ Nhiều
เ–อ เจอ ơơ Gặp
เ–ียะ เกี๊ยะ ia Guốc
เ–ีย เสีย iaa Hỏng
เ–ือะ เกือะ ưa Âm luyện đọc
เ–ือ เรือ ưaa Thuyền
–ัวะ ผัวะ ua Tiếng đập
–ัว วัว uaa Bò
–ำ น้ำ am Nước
ใ– ใจ ai Trái tim
ไ– ไฟ ai Lửa
เ–า เรา ao Chúng ta`.split('\n').map((row,i)=>{let [c,w,r,...m]=row.split(' ');return {c,w,r,m:m.join(' '),k:i<24?4+i%2:6,s:w}})
