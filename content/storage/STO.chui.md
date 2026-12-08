---
id: STO.chui
kind: store
status: proposed
updated: 2026-12-08
aliases: [kho chữ chửi, chữ tục, chui]
sources:
  - "tác giả 08/12: đẩy các từ chửi vào storage; thêm kênh người kể, trước mắt cho tự thoại, độc thoại của nhân vật qua người kể; không cần PROP, thực hiện luôn"
  - "[[rules/swearing/chui-bay-thiet-ke|rules/swearing/chui-bay-thiet-ke.md §1–§3]] (ví dụ chốt hướng 01/11)"
  - "[[rules/registers|rules/registers.md §2.2 luật 6]] (viết tắt trong chat: đm, vcl)"
  - "giọng Vũ (ngu, ngáo chó, mẹ nó); chương và bản nháp (grep thô 08/12)"
---
# STO.chui · Kho chữ chửi

Bảng tra thuần ([[SCH.store]]): chữ nào là chữ tục, dùng được từ mức nào, đi được kênh nào, viết tắt thế nào, chạm vào đâu. Cách dùng là luật: [[LAW.swearing.levels]] (`data:` trỏ về đây). Ai được chửi chữ gì nằm ở giọng của nhân vật, không ở đây.

**Cột**
- **loại:** `tục` (tính vào giới hạn của C3) · `chửi` (chửi không tục, dùng được ở mức 1) · `cảm thán` (sốc, không nhắm ai, không tục).
- **mức:** mức thấp nhất của thang ba mức (C2) mà chữ dùng được.
- **kênh:** `thoại` (lời nói) · `chat` (khối `:::chat`) · `kể-tự` (tự thoại, độc thoại của nhân vật qua người kể: gián tiếp tự do, khối R9; C5). Kênh `kể-thuần` (lời kể không gắn đầu nhân vật nào) **chưa mở**.
- **viết tắt:** dạng trong `:::chat` (C4); `—` là giữ nguyên.
- **chạm:** `thân thể` · `giới` · `nhóm bản thể` · `tình dục` · `—`. Dòng có `chạm` không mở kênh `kể-tự` (ART.0.8).
- **Hà Tĩnh:** dòng tương ứng ở [[STO.ha-tinh]], không chép lại.
- **status:** từng dòng, `proposed` tới khi tác giả duyệt.

## tục

| Chữ | Mức | Kênh | Viết tắt | Chạm | Hà Tĩnh | Nguồn | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| đéo | 2 | thoại, chat, kể-tự | — | — | | chui-bay-thiet-ke §1 ("Béo quá đéo chạy được à?") | proposed |
| địt mẹ | 3 | thoại, chat, kể-tự | đm | — | | registers §2.2 luật 6 | proposed |
| địt con cụ mày | 3 | thoại, chat | — | — | | chui-bay-thiet-ke §1 (Áo đen) | proposed |
| con mẹ mày | 3 | thoại, chat, kể-tự | — | — | | chui-bay-thiet-ke §1 ("Cút con mẹ mày đi thằng em.") | proposed |
| con mẹ nó | 2 | thoại, chat, kể-tự | cmn | — | | grep thô | proposed |
| mẹ nó | 2 | thoại, chat, kể-tự | — | — | | giọng Vũ ("Thích thì nói mẹ nó đi.") | proposed |
| vãi lồn | 2 | thoại, chat | vl | tình dục | | grep thô | proposed |
| vãi cả lồn | 2 | thoại, chat | vcl | tình dục | | registers §2.2 luật 6 | proposed |
| lồn | 3 | thoại | — | tình dục | | grep thô | proposed |
| cặc | 3 | thoại | — | tình dục | | grep thô | proposed |

## chửi

| Chữ | Mức | Kênh | Viết tắt | Chạm | Hà Tĩnh | Nguồn | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ngu | 1 | thoại, chat, kể-tự | — | — | "cân nớ bị ngu à?" ([[STO.ha-tinh]] `cân`) | giọng Vũ `locked 30/10` | proposed |
| ngáo chó | 1 | thoại, chat, kể-tự | — | — | | giọng Vũ `locked 30/10` | proposed |
| óc chó | 1 | thoại, chat, kể-tự | — | — | | grep thô | proposed |
| thằng chó | 1 | thoại, chat, kể-tự | — | — | cân chó ([[STO.ha-tinh]] `cân`) | grep thô | proposed |
| bố mày (tự xưng) | 1 | thoại, chat, kể-tự | — | — | | grep thô | proposed |
| cút | 1 | thoại, chat, kể-tự | — | — | | chui-bay-thiet-ke §1 | proposed |

## cảm thán

| Chữ | Mức | Kênh | Viết tắt | Chạm | Hà Tĩnh | Nguồn | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| vãi | 1 | thoại, chat, kể-tự | — | — | | grep thô | proposed |
| như cứt (chê: dở, tệ) | 1 | thoại, chat, kể-tự | — | — | | tác giả 08/12 | proposed |
| vãi cứt | 1 | thoại, chat, kể-tự | — | — | | tác giả 08/12 | proposed |
| ăn cứt rồi (= chết tao rồi) | 1 | thoại, chat, kể-tự | — | — | | tác giả 08/12 | proposed |
