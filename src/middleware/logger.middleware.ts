import { Elysia } from "elysia";

// Middleware (Elysia plugin) สำหรับ log คำขอเข้ามาแต่ละครั้ง
// ใช้ store เก็บเวลาเริ่มต้น เพื่อคำนวณ response time
export const loggerMiddleware = new Elysia({ name: "logger" })
  .state("requestStartedAt", 0)
  .onRequest(({ store, request }) => {
    store.requestStartedAt = performance.now();
    console.log(`→ ${request.method} ${new URL(request.url).pathname}`);
  })
  .onAfterResponse(({ store, request, set }) => {
    const duration = (performance.now() - store.requestStartedAt).toFixed(2);
    console.log(
      `← ${request.method} ${new URL(request.url).pathname} ${set.status ?? 200} (${duration}ms)`
    );
  });
