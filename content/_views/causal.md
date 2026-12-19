# causal network (SINH)

Sinh bởi `npm run canon:check` từ trường `caused-by` (khai ở phía kết quả) và `belief-out`, `beliefs` của tình tiết (docs/framework/relationships.md, *Causal network*). Không sửa tay.

## Cạnh đã khai

| Nguyên nhân | Kết quả | via |
| --- | --- | --- |
| `PAST.T.Q2-005` | `PAST.T.Q2-007` | `B.thuyen-024` |
| `PAST.T.Q2-004` | `PAST.T.Q2-008` | `B.thuyen-030` |
| `PAST.T.Q2-006` | `PAST.T.Q2-009` | `B.thuyen-010` |
| `PAST.T.Q2-009` | `PAST.T.Q2-011` | `B.thuyen-010` |
| `PAST.T.Q2-010` | `PAST.T.Q2-011` | `B.thuyen-038` |

## Gợi ý

Lá PAST sinh niềm tin B × tình tiết ngoài PAST dùng B, chưa có cạnh `caused-by` via B. Chọn cặp nào thật sự giải thích cho nhau rồi khai ở phía kết quả.

| Lá PAST (sinh) | Tình tiết (dùng) | Niềm tin |
| --- | --- | --- |
| `PAST.T.PV.NEN-001` | `FAM.T-001` | `B.thuyen-024` |
| `PAST.T.PV.NEN-009` | `FAM.T-001` | `B.thuyen-024` |
| `PAST.T.Q1-001` | `FAM.T-001` | `B.thuyen-024` |
| `PAST.T.Q1.NEN-004` | `FAM.T-001` | `B.thuyen-024` |
| `PAST.T.Q2-005` | `FAM.T-001` | `B.thuyen-024` |
| `PAST.T.VM-001` | `FAM.T-001` | `B.thuyen-024` |
| `PAST.T.PV-001` | `X-011-001` | `B.thuyen-034` |
| `PAST.T.Q3-003` | `X-011-001` | `B.thuyen-034` |
| `PAST.T.Q2-001` | `ROM.TN-003` | `B.thuyen-037` |
| `PAST.T.Q2-001` | `THR.LAB-001` | `B.thuyen-037` |
| `PAST.T.Q3-002` | `ROM.TN-003` | `B.thuyen-037` |
| `PAST.T.Q3-002` | `THR.LAB-001` | `B.thuyen-037` |
