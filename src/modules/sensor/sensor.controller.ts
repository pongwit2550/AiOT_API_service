import { Elysia } from "elysia";
import { SensorType } from "@/types/sensor.types";
import { sensorService } from "./sensor.service";
import { sensorModels, historyQuery, deviceParams } from "./sensor.model";

// Controller: รับ request -> validate (model) -> เรียก service -> ส่ง response
// ทุก route อยู่ภายใต้ prefix /sensor
export const sensorController = new Elysia({ prefix: "/sensor" })
  .model(sensorModels)

  // ---------- POST: บันทึกค่าจากเซ็นเซอร์ ----------
  .post(
    "/temperature",
    ({ body }) => {
      const reading = sensorService.recordTemperature(body);
      return { success: true, data: reading };
    },
    { body: "sensor.temperature.body" }
  )

  .post(
    "/pressure",
    ({ body }) => {
      const reading = sensorService.recordPressure(body);
      return { success: true, data: reading };
    },
    { body: "sensor.pressure.body" }
  )

  .post(
    "/humidity",
    ({ body }) => {
      const reading = sensorService.recordHumidity(body);
      return { success: true, data: reading };
    },
    { body: "sensor.humidity.body" }
  )

  .post(
    "/gps",
    ({ body }) => {
      const reading = sensorService.recordGps(body);
      return { success: true, data: reading };
    },
    { body: "sensor.gps.body" }
  )

  // ---------- GET: ดึงค่าล่าสุดของแต่ละประเภท ----------
  .get("/temperature/latest", () => ({
    success: true,
    data: sensorService.latest(SensorType.TEMPERATURE) ?? null,
  }))

  .get("/pressure/latest", () => ({
    success: true,
    data: sensorService.latest(SensorType.PRESSURE) ?? null,
  }))

  .get("/humidity/latest", () => ({
    success: true,
    data: sensorService.latest(SensorType.HUMIDITY) ?? null,
  }))

  .get("/gps/latest", () => ({
    success: true,
    data: sensorService.latest(SensorType.GPS) ?? null,
  }))

  // ---------- GET: ดึงประวัติย้อนหลังของแต่ละประเภท ----------
  .get(
    "/temperature/history",
    ({ query }) => ({
      success: true,
      data: sensorService.history(SensorType.TEMPERATURE, query.limit),
    }),
    { query: "sensor.history.query" }
  )

  .get(
    "/pressure/history",
    ({ query }) => ({
      success: true,
      data: sensorService.history(SensorType.PRESSURE, query.limit),
    }),
    { query: "sensor.history.query" }
  )

  .get(
    "/humidity/history",
    ({ query }) => ({
      success: true,
      data: sensorService.history(SensorType.HUMIDITY, query.limit),
    }),
    { query: "sensor.history.query" }
  )

  .get(
    "/gps/history",
    ({ query }) => ({
      success: true,
      data: sensorService.history(SensorType.GPS, query.limit),
    }),
    { query: "sensor.history.query" }
  )

  // ---------- GET: สรุปค่าล่าสุดของทุกเซ็นเซอร์รวมกัน ----------
  .get("/summary", () => ({
    success: true,
    data: sensorService.summary(),
  }))

  // ---------- GET: ดึงข้อมูลทั้งหมดตาม deviceId ----------
  .get(
    "/device/:deviceId",
    ({ params, query }) => ({
      success: true,
      data: sensorService.byDevice(params.deviceId, query.limit),
    }),
    { params: "sensor.device.params", query: "sensor.history.query" }
  );
