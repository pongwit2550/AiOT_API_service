import {
  SensorType,
  type SensorReading,
  type TemperatureReading,
  type PressureReading,
  type HumidityReading,
  type GpsReading,
} from "@/types/sensor.types";

// ในตัวอย่างนี้ใช้ in-memory store
// ในระบบจริงให้เปลี่ยนไปต่อกับฐานข้อมูล (Postgres, InfluxDB สำหรับ time-series ก็เหมาะมาก)
class SensorStore {
  private readings: SensorReading[] = [];

  private genId(): string {
    return crypto.randomUUID();
  }

  add(reading: SensorReading) {
    this.readings.push(reading);
    return reading;
  }

  addTemperature(input: {
    deviceId: string;
    value: number;
    unit?: "C" | "F";
    timestamp?: number;
  }): TemperatureReading {
    const reading: TemperatureReading = {
      id: this.genId(),
      type: SensorType.TEMPERATURE,
      deviceId: input.deviceId,
      value: input.value,
      unit: input.unit ?? "C",
      timestamp: input.timestamp ?? Date.now(),
    };
    return this.add(reading) as TemperatureReading;
  }

  addPressure(input: {
    deviceId: string;
    value: number;
    timestamp?: number;
  }): PressureReading {
    const reading: PressureReading = {
      id: this.genId(),
      type: SensorType.PRESSURE,
      deviceId: input.deviceId,
      value: input.value,
      timestamp: input.timestamp ?? Date.now(),
    };
    return this.add(reading) as PressureReading;
  }

  addHumidity(input: {
    deviceId: string;
    value: number;
    timestamp?: number;
  }): HumidityReading {
    const reading: HumidityReading = {
      id: this.genId(),
      type: SensorType.HUMIDITY,
      deviceId: input.deviceId,
      value: input.value,
      timestamp: input.timestamp ?? Date.now(),
    };
    return this.add(reading) as HumidityReading;
  }

  addGps(input: {
    deviceId: string;
    latitude: number;
    longitude: number;
    altitude?: number;
    accuracy?: number;
    timestamp?: number;
  }): GpsReading {
    const reading: GpsReading = {
      id: this.genId(),
      type: SensorType.GPS,
      deviceId: input.deviceId,
      latitude: input.latitude,
      longitude: input.longitude,
      altitude: input.altitude,
      accuracy: input.accuracy,
      timestamp: input.timestamp ?? Date.now(),
    };
    return this.add(reading) as GpsReading;
  }

  getByType(type: SensorType, limit = 100): SensorReading[] {
    return this.readings
      .filter((r) => r.type === type)
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, limit);
  }

  getLatestByType(type: SensorType): SensorReading | undefined {
    return this.getByType(type, 1)[0];
  }

  getByDevice(deviceId: string, limit = 100): SensorReading[] {
    return this.readings
      .filter((r) => r.deviceId === deviceId)
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, limit);
  }

  getAllLatestSummary() {
    return {
      temperature: this.getLatestByType(SensorType.TEMPERATURE) ?? null,
      pressure: this.getLatestByType(SensorType.PRESSURE) ?? null,
      humidity: this.getLatestByType(SensorType.HUMIDITY) ?? null,
      gps: this.getLatestByType(SensorType.GPS) ?? null,
    };
  }
}

// Singleton store ใช้ร่วมกันทั้ง service
const store = new SensorStore();

export const sensorService = {
  recordTemperature: (input: {
    deviceId: string;
    value: number;
    unit?: "C" | "F";
    timestamp?: number;
  }) => store.addTemperature(input),

  recordPressure: (input: {
    deviceId: string;
    value: number;
    timestamp?: number;
  }) => store.addPressure(input),

  recordHumidity: (input: {
    deviceId: string;
    value: number;
    timestamp?: number;
  }) => store.addHumidity(input),

  recordGps: (input: {
    deviceId: string;
    latitude: number;
    longitude: number;
    altitude?: number;
    accuracy?: number;
    timestamp?: number;
  }) => store.addGps(input),

  history: (type: SensorType, limit?: number) => store.getByType(type, limit),

  latest: (type: SensorType) => store.getLatestByType(type),

  byDevice: (deviceId: string, limit?: number) =>
    store.getByDevice(deviceId, limit),

  summary: () => store.getAllLatestSummary(),
};
