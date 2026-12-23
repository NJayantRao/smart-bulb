import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { moods } from "./lib/mood.js";
import {
  blinkColors,
  getStatus,
  runMood,
  setColor,
  turnOffBulb,
  turnOnBulb,
} from "./service.js";

const moodNames = Object.keys(moods) as [string, ...string[]];
const textResult = (text: string) => ({
  content: [{ type: "text" as const, text }],
});

export const registerBulbTools = (server: McpServer) => {
  server.registerTool(
    "get_bulb_status",
    {
      description: "Get the current on/off status of the smart bulb.",
      inputSchema: {},
    },
    async () => {
      const status = await getStatus();
      return textResult(`Bulb is ${status}`);
    },
  );

  server.registerTool(
    "turn_on_bulb",
    {
      description: "Turn on the smart bulb.",
      inputSchema: {},
    },
    async () => {
      await turnOnBulb();
      return textResult("Bulb turned on.");
    },
  );

  server.registerTool(
    "turn_off_bulb",
    {
      description: "Turn off the smart bulb.",
      inputSchema: {},
    },
    async () => {
      await turnOffBulb();
      return textResult("Bulb turned off.");
    },
  );

  server.registerTool(
    "set_bulb_color",
    {
      description: "Set the bulb's RGB color and optional dimming percentage.",
      inputSchema: {
        r: z.number().int().min(0).max(255),
        g: z.number().int().min(0).max(255),
        b: z.number().int().min(0).max(255),
        dimming: z.number().int().min(0).max(100).optional(),
      },
    },
    async ({ r, g, b, dimming }) => {
      await setColor(r, g, b, dimming);
      return textResult(`Bulb color set to RGB(${r}, ${g}, ${b}).`);
    },
  );

  server.registerTool(
    "blink_bulb",
    {
      description: "Run one complete cycle of the bulb's configured blink sequence.",
      inputSchema: {},
    },
    async () => {
      await blinkColors();
      return textResult("Blink sequence completed.");
    },
  );

  server.registerTool(
    "set_bulb_mood",
    {
      description: "Run one complete color cycle for the selected bulb mood.",
      inputSchema: {
        mood: z.enum(moodNames),
      },
    },
    async ({ mood }) => {
      await runMood(mood);
      return textResult(`Completed one ${mood} mood cycle.`);
    },
  );
};
