const request = require("supertest");
const app = require("../app");

describe("Blog API", () => {
  test("GET /api/health returns ok", async () => {
    const res = await request(app).get("/api/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test("POST /api/posts without fields returns 400", async () => {
    const res = await request(app).post("/api/posts").send({ title: "Only title" });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });
});
