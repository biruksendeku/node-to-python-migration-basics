import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Hello World" });
});

app.get("/users/:id", (req, res) => {
  res.json({ userId: req.params.id });
});

export default app;
