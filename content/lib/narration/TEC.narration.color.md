---
id: TEC.narration.color
kind: style
grain: move
status: locked
updated: 2026-11-14
aspect: narration
force: mac-dinh
applies-to: "*"
effective: "OPEN → POST"
check: human
sources:
  - "_archive/nguon-v2/01-rules-viet.md, Cảm xúc chuyển dạng, không gọi tên, Màu sắc của lời kể (chốt 18/10)"
---
# TEC.narration.color · Màu của lời kể

Lời kể được **nhuộm** bởi trạng thái của nhân vật POV; người đọc cảm được cái nhân vật cảm qua màu câu chữ, trước cả khi hiểu ra. Dùng cho POV Thuyên (cùng chuỗi chuyển dạng ở [[CH.thuyen.voice]] `narration`) và mọi POV khác (POV khác còn được gọi tên cảm xúc, [[LAW.naming.emotion]]). Thuộc [[STY.default]] (`defaults`, tác giả 14/11), bật mặc định; register của tuyến, node hoặc event được cấm nó (`forbids`).

## steps

1. **Nhuộm chữ:** lời kể mượn chữ và nhịp của trạng thái nhân vật đang ở trong. Co lại thì động từ nhỏ đi (co, nép, lùi, rúc); mong thì câu hướng ra xa; khinh thì câu chính xác, đo đếm.
2. **Bảng màu giác quan** (cho người viết; không đưa tên trạng thái vào truyện):

| Trạng thái | Ánh sáng, nhiệt độ, âm thanh, vật | Nhịp câu |
| --- | --- | --- |
| Mong | ánh sáng ở xa; âm thanh đang tới (tiếng xe đầu ngõ) | câu hướng tới, có chỗ chờ |
| Tủi | ẩm, nhỏ, gần; tiếng khẽ (gối ẩm, nước nhỏ giọt, góc phòng) | câu co lại, động từ nhỏ |
| Cay | nóng, khô, sắc cạnh (nắng gắt, mép giấy cứa tay, sạn trong cơm) | câu cứng, cụt |
| Nhục | ánh sáng quá rõ, bị nhìn, phản chiếu (kính tủ, đèn trần, ô camera) | câu dừng lâu trên một chi tiết |
| Sợ | âm thanh phóng to, thời gian chậm (tiếng quạt, nồi cơm tách) | câu ngắn, đếm |
| Rỗng | không gian rộng, vang, đều (sân vắng, quạt trần, hành lang) | câu đều, lặp |
| Ấm | mùi, vật chạm tay (dầu gió, lạc rang, chăn) | câu mềm, dài vừa |
| Khinh | lạnh, chính xác, đo đếm (con số, khoảng cách, cỡ chữ) | câu gọn, liệt kê |

   Nhiều trạng thái cùng lúc thì ghép màu (mặt cười theo câu "cục đất": ấm cộng ánh sáng quá rõ).
3. **Cùng một vật, đổi màu theo tâm trạng:** tủ kính lúc mong sáng như cửa hiệu, lúc nhục lạnh như quầy thuốc, lúc khinh chỉ còn mấy tấm kính và một cái khóa. Vật lặp lại là thước đo cảm xúc.
4. **Nhịp câu là nhiệt độ:** nóng thì cụt; lạnh thì đều; tràn thì một câu dài không ngắt.
5. **Chọn chi tiết, không bẻ thế giới:** màu nằm ở việc chọn chi tiết nào và kể bằng chữ nào; không đổi thời tiết theo tâm trạng (không cho trời mưa vì anh buồn).

## dials

Màu theo giọng của từng POV: Nhi gọi tên thẳng, giọng ghi chú điện thoại; Phong nhìn qua ống kính, màu là ánh sáng và hạt phim; Diệp Anh giữ hình ảnh, gọi tên rồi tự sửa cho đẹp; Khải gần như không gọi tên, màu lạnh, liệt kê.

## fails

- Thay chi tiết bằng tính từ màu ("buồn bã", "u ám", "nặng nề").
- Bẻ thời tiết theo tâm trạng.

## samples

none
