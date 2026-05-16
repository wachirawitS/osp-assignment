# Inventory Allocation

Allocates order quantity from inventory batches using **FEFO** (First Expired, First Out).

## Flowchart

```mermaid
flowchart TD
    A([Start]) --> B[รับ orderQty และ batches]
    B --> C[รวม qty ทุก batch]
    C --> D{totalQty >= orderQty?}
    D -- No --> E([throw Error: Insufficient inventory])
    D -- Yes --> F[แปลง exp_date → timestamp ด้วย Date.parse]
    F --> G[เรียง batch จาก timestamp น้อย → มาก\nหมดอายุก่อน ขึ้นก่อน - FEFO]
    G --> H[rem = orderQty\nacc = array ว่าง]
    H --> I{ยังมี batch ที่ยังไม่ผ่าน?}
    I -- No --> L([คืน acc])
    I -- Yes --> J{rem <= 0?}
    J -- Yes --> L
    J -- No --> K[allocated_qty = min qty rem\nrem -= allocated_qty\nacc.push batch_id, allocated_qty]
    K --> I
```

## Example

**Input**

| batch_id | qty | exp_date   |
|----------|-----|------------|
| B001     | 10  | 2026-12-01 |
| B002     | 20  | 2026-06-01 |
| B003     | 15  | 2026-09-01 |

`orderQty = 25`

**Output**

| batch_id | allocated_qty |
|----------|---------------|
| B002     | 20            |
| B003     | 5             |

## Getting Started

**1. ติดตั้ง dependencies**

```bash
npm install
```

**2. รันโปรเจ็ค**

```bash
# วิธีที่ 1 — dev mode (แนะนำ ไม่ต้อง build)
npm run dev

# วิธีที่ 2 — build แล้วรัน
npm run build
npm run start
```

## Scripts

| คำสั่ง | หน้าที่ |
|--------|---------|
| `npm run dev` | รัน TypeScript โดยตรงผ่าน tsx (ไม่ต้อง build) |
| `npm run build` | คอมไพล์ TypeScript → `dist/` |
| `npm run start` | รันไฟล์ที่คอมไพล์แล้วใน `dist/` |
| `npm run build:watch` | คอมไพล์ใหม่อัตโนมัติเมื่อไฟล์เปลี่ยน |
