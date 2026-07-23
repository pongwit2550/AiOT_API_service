import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { cors } from "@elysiajs/cors";

import { errorMiddleware } from "@/middleware/error.middleware";
import { loggerMiddleware } from "@/middleware/logger.middleware";
import { sensorController } from "@/modules/sensor/sensor.controller";

const PORT = Number(process.env.PORT ?? 3000);

const app = new Elysia()
  .use(cors())
  .use(
    swagger({
      path: "/docs",
      documentation: {
        info: {
          title: "Sensor API Gateway",
          version: "1.0.0",
          description:
            "API Gateway สำหรับรับ-ส่งข้อมูลเซ็นเซอร์: temperature, pressure, humidity, gps",
        },
        tags: [{ name: "sensor", description: "Sensor measurement endpoints" }],
      },
    })
  )
  .use(errorMiddleware) // ดักจับ error ทั้งหมด (ควรอยู่ก่อน route)
  .use(loggerMiddleware) // log ทุก request/response
  .get("/", () => ({
    service: "sensor-api-gateway",
    status: "ok",
    docs: "/docs",
  }))
  .use(sensorController) // module: /sensor/*
  .listen(PORT);

console.log(
  `🦊 Sensor API Gateway กำลังทำงานที่ http://${app.server?.hostname}:${app.server?.port}`
);
console.log(`📄 API Docs (Swagger): http://localhost:${PORT}/docs`);

export type App = typeof app;
