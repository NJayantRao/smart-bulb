import express from "express";
import type { Router } from "express";
import {
  blinkController,
  getStatusController,
  moodController,
  setColorController,
  turnOffBulbController,
  turnOnBulbController,
} from "./controller/bulb.controller.js";

const router: Router = express.Router();

router.get("/status", getStatusController);
router.post("/mood", moodController);
router.post("/blink", blinkController);
router.post("/set-color", setColorController);
router.post("/on", turnOnBulbController);
router.post("/off", turnOffBulbController);

export { router };
