import type { Request, Response } from "express";
import {
  getStatus,
  blinkColors,
  runMood,
  setColor,
  turnOffBulb,
  turnOnBulb,
} from "../service.js";
import { moods } from "../lib/mood.js";

const parseColorComponent = (value: unknown): number | undefined => {
  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    return undefined;
  }

  const component = Number(value);
  return component <= 255 ? component : undefined;
};

export const getStatusController = async (req: Request, res: Response) => {
  try {
    const status = await getStatus();
    res.status(200).json({ message: `Bulb is ${status}`, status: true });
  } catch (error) {
    console.error("Error fetching bulb status:", error);
    res
      .status(500)
      .json({ message: "Error fetching bulb status", status: false });
  }
};

export const turnOnBulbController = async (req: Request, res: Response) => {
  try {
    await turnOnBulb();
    res.status(200).json({ message: "Bulb turned on", status: true });
  } catch (error) {
    console.error("Error turning on the bulb:", error);
    res.status(500).json({ message: "Error turning on the bulb", status: false });
  }
};

export const turnOffBulbController = async (req: Request, res: Response) => {
  try {
    await turnOffBulb();
    res.status(200).json({ message: "Bulb turned off", status: true });
  } catch (error) {
    console.error("Error turning off the bulb:", error);
    res.status(500).json({ message: "Error turning off the bulb", status: false });
  }
};

export const setColorController = async (req: Request, res: Response) => {
  const r = parseColorComponent(req.query.r);
  const g = parseColorComponent(req.query.g);
  const b = parseColorComponent(req.query.b);

  if (r === undefined || g === undefined || b === undefined) {
    res.status(400).json({
      message: "r, g and b query parameters must be whole numbers from 0 to 255",
      status: false,
    });
    return;
  }

  try {
    await setColor(r, g, b);
    res.status(200).json({ message: "Bulb color set", status: true });
  } catch (error) {
    console.error("Error setting bulb color:", error);
    res.status(500).json({ message: "Error setting bulb color", status: false });
  }
};

export const blinkController = (req: Request, res: Response) => {
  void blinkColors().catch((error: unknown) => {
    console.error("Error running bulb blink sequence:", error);
  });

  res.status(202).json({ message: "Bulb blink sequence started", status: true });
};

export const moodController = (req: Request, res: Response) => {
  const moodName = req.query.mood;
  if (typeof moodName !== "string" || !Object.hasOwn(moods, moodName)) {
    res.status(400).json({
      message: `mood must be one of: ${Object.keys(moods).join(", ")}`,
      status: false,
    });
    return;
  }

  void runMood(moodName).catch((error: unknown) => {
    console.error(`Error running ${moodName} mood:`, error);
  });

  res.status(202).json({ message: `${moodName} mood started`, status: true });
};
