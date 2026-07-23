# Elysia Sensor API Gateway

API Gateway สำหรับรับและดึงข้อมูลจากเซ็นเซอร์ 4 ชนิด: **temperature, pressure, humidity, gps**
เขียนด้วย [Elysia](https://elysiajs.com) (Bun) แยกเลเยอร์ชัดเจนตาม Controller / Middleware / Module

## โครงสร้างโปรเจกต์

```
src/
├── index.ts                        # entry point, ประกอบ middleware + module ทั้งหมด
├── middleware/
│   ├── logger.middleware.ts        # log request/response ทุกครั้ง
│   └── error.middleware.ts         # ดักจับ error ให้ response เป็นรูปแบบเดียวกัน
├── modules/
│   └── sensor/
│       ├── sensor.controller.ts    # กำหนด route ทั้งหมดของ /sensor/*
│       ├── sensor.service.ts       # business logic + in-memory data store
│       └── sensor.model.ts         # schema validation (t.Object) ของแต่ละ endpoint
└── types/
    └── sensor.types.ts             # TypeScript types/interfaces ของข้อมูลเซ็นเซอร์
```

แนวคิดการแยกชั้น:
- **Model** (`sensor.model.ts`): กำหนดรูปแบบ/validate ข้อมูลขาเข้า-ขาออก
- **Service** (`sensor.service.ts`): ตรรกะทางธุรกิจ, จัดการข้อมูล (ในตัวอย่างเก็บใน memory, ใช้งานจริงต่อ DB ได้เลย)
- **Controller** (`sensor.controller.ts`): รับ request, เรียก service, ส่ง response กลับ
- **Middleware** (`middleware/*.ts`): ทำงานคร่อมทุก request เช่น logging, error handling

## ติดตั้งและรัน

ต้องมี [Bun](https://bun.sh) ติดตั้งไว้ก่อน

```bash
bun install
bun run dev      # โหมด dev (auto reload)
# หรือ
bun run start
```

เซิร์ฟเวอร์จะรันที่ `http://localhost:3000`
ดู API docs (Swagger UI) อัตโนมัติที่ `http://localhost:3000/docs`

## Endpoints

### บันทึกค่าเซ็นเซอร์ (POST)

| Method | Path                  | Body                                                              |
|--------|-----------------------|--------------------------------------------------------------------|
| POST   | `/sensor/temperature` | `{ deviceId, value, unit?: "C"\|"F", timestamp? }`                 |
| POST   | `/sensor/pressure`    | `{ deviceId, value, timestamp? }`                                  |
| POST   | `/sensor/humidity`    | `{ deviceId, value, timestamp? }`                                  |
| POST   | `/sensor/gps`         | `{ deviceId, latitude, longitude, altitude?, accuracy?, timestamp? }` |

ตัวอย่าง:
```bash
curl -X POST http://localhost:3000/sensor/temperature \
  -H "Content-Type: application/json" \
  -d '{"deviceId": "device-01", "value": 28.5, "unit": "C"}'

curl -X POST http://localhost:3000/sensor/gps \
  -H "Content-Type: application/json" \
  -d '{"deviceId": "device-01", "latitude": 13.7563, "longitude": 100.5018}'
```

### ดึงค่าล่าสุด (GET)

- `GET /sensor/temperature/latest`
- `GET /sensor/pressure/latest`
- `GET /sensor/humidity/latest`
- `GET /sensor/gps/latest`
- `GET /sensor/summary` — สรุปค่าล่าสุดของทั้ง 4 ชนิดในครั้งเดียว

### ดึงประวัติย้อนหลัง (GET, query `?limit=`)

- `GET /sensor/temperature/history?limit=50`
- `GET /sensor/pressure/history?limit=50`
- `GET /sensor/humidity/history?limit=50`
- `GET /sensor/gps/history?limit=50`

### ดึงข้อมูลตามอุปกรณ์

- `GET /sensor/device/:deviceId?limit=50`

## ต่อยอด

- เปลี่ยน `sensor.service.ts` จาก in-memory ไปต่อกับฐานข้อมูลจริง เช่น PostgreSQL หรือ InfluxDB/TimescaleDB (เหมาะกับ time-series)
- เพิ่ม middleware auth (เช่น API key header) ก่อนถึง controller
- เพิ่ม module อื่น ๆ (เช่น `alert`, `device`) โดยทำตามแพทเทิร์นเดียวกับ `sensor/`
