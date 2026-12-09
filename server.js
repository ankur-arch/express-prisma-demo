import express from "express";
import { db } from "./src/prisma/db.ts";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/products", async (req, res) => {
  const products = await db.orm.public.Product.orderBy((p) => p.id.asc()).all();
  res.json(products);
});

app.post("/products", async (req, res) => {
  const product = await db.orm.public.Product.create({ name: req.body.name });
  res.status(201).json(product);
});

const server = app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

// Finish open requests and close the database connections when Sevalla stops the instance.
process.on("SIGTERM", () => {
  server.close(async () => {
    await db.close();
  });
});
