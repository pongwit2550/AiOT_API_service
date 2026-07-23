import { t } from "elysia";

// -------- Body schemas สำหรับรับข้อมูลเข้ามา (validation) --------

export const temperatureBody = t.Object({
  deviceId: t.String({ minLength: 1 }),
  value: t.Number(),
  unit: t.Optional(t.Union([t.Literal("C"), t.Literal("F")])),
  timestamp: t.Optional(t.Number()),
});

export const pressureBody = t.Object({
  deviceId: t.String({ minLength: 1 }),
  value: t.Number({ minimum: 0 }),
  timestamp: t.Optional(t.Number()),
});

export const humidityBody = t.Object({
  deviceId: t.String({ minLength: 1 }),
  value: t.Number({ minimum: 0, maximum: 100 }),
  timestamp: t.Optional(t.Number()),
});

export const gpsBody = t.Object({
  deviceId: t.String({ minLength: 1 }),
  latitude: t.Number({ minimum: -90, maximum: 90 }),
  longitude: t.Number({ minimum: -180, maximum: 180 }),
  altitude: t.Optional(t.Number()),
  accuracy: t.Optional(t.Number()),
  timestamp: t.Optional(t.Number()),
});

// -------- Params / Query schemas --------

export const deviceParams = t.Object({
  deviceId: t.String({ minLength: 1 }),
});

export const historyQuery = t.Object({
  limit: t.Optional(t.Numeric({ minimum: 1, maximum: 1000 })),
});

// Elysia model group เพื่อ reuse ผ่าน .model() ใน controller
export const sensorModels = {
  "sensor.temperature.body": temperatureBody,
  "sensor.pressure.body": pressureBody,
  "sensor.humidity.body": humidityBody,
  "sensor.gps.body": gpsBody,
  "sensor.device.params": deviceParams,
  "sensor.history.query": historyQuery,
};
