import { Elysia } from "elysia";

// Middleware (Elysia plugin) สำหรับดักจับ error ทั้งหมดในระบบ
// แปลงให้เป็นรูปแบบ JSON ที่สม่ำเสมอ พร้อม status code ที่เหมาะสม
export const errorMiddleware = new Elysia({ name: "error-handler" }).onError(
  ({ code, error, set }) => {
    switch (code) {
      case "VALIDATION":
        set.status = 400;
        return {
          success: false,
          error: "Validation failed",
          details: error.message,
        };

      case "NOT_FOUND":
        set.status = 404;
        return {
          success: false,
          error: "Route not found",
        };

      case "INTERNAL_SERVER_ERROR":
        set.status = 500;
        return {
          success: false,
          error: "Internal server error",
        };

      default:
        set.status = 500;
        return {
          success: false,
          error: error instanceof Error ? error.message : "Unknown error",
        };
    }
  }
);
