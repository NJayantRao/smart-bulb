import express from "express";
import ENV from "./lib/env.js";
import { router } from "./bulb.routes.js";

const app = express();
const PORT = ENV.PORT || 3000;

app.get("/", (_req, res) => {
  res.send("Hello, World!");
});

app.use("/bulb", router);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}...`);
});
