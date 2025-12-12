const request = require("supertest");
const app = require("../app");
const db = require("../db");

describe("Orders API", () => {

  beforeAll(async () => {
    await db.connect();
  });

  afterAll(async () => {
    await db.close();
  });

  it("GET /orders should return an array", async () => {
    const res = await request(app).get("/orders");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("POST /orders creates an order", async () => {
    const order = {
      productId: "12345",
      quantity: 2
    };

    const res = await request(app)
      .post("/orders")
      .send(order);

    expect(res.status).toBe(201);
    expect(res.body.quantity).toBe(2);
  });
});
