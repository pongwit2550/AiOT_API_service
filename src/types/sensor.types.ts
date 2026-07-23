// ประเภทของเซ็นเซอร์ที่ระบบรองรับ
export enum SensorType {
  TEMPERATURE = "temperature",
  PRESSURE = "pressure",
  HUMIDITY = "humidity",
  GPS = "gps",
}

// โครงสร้างข้อมูลพื้นฐานที่ทุก reading ต้องมี
export interface BaseReading {
  id: string;
  deviceId: string;
  timestamp: number; // unix timestamp (ms)
}

export interface TemperatureReading extends BaseReading {
  type: SensorType.TEMPERATURE;
  value: number; // องศาเซลเซียส
  unit: "C" | "F";
}

export interface PressureReading extends BaseReading {
  type: SensorType.PRESSURE;
  value: number; // hPa
}

export interface HumidityReading extends BaseReading {
  type: SensorType.HUMIDITY;
  value: number; // % relative humidity
}

export interface GpsReading extends BaseReading {
  type: SensorType.GPS;
  latitude: number;
  longitude: number;
  altitude?: number;
  accuracy?: number; // เมตร
}

export type SensorReading =
  | TemperatureReading
  | PressureReading
  | HumidityReading
  | GpsReading;
