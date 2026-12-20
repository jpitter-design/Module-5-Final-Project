import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";

describe("Assignment API (supertest)", () => {
  it("GET /api/assignments responde con estado 200 y un array", async () => {
    const res = await request(app).get("/api/assignments");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});