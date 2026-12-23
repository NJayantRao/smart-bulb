import dgram from "dgram";
import "dotenv/config";
import { moods } from "./lib/mood.js";

type BulbStatus = "on" | "off";

const getBulbAddress = () => {
  const ip = process.env.BULB_IP || "10.141.37.210";
  const port = Number(process.env.BULB_PORT || 38899);

  if (!ip) {
    throw new Error("BULB_IP must be configured");
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("BULB_PORT must be an integer from 1 to 65535");
  }

  return { ip, port };
};

export const MAX_COLOR_TRANSITION_SECONDS = 30;
export const MIN_COLOR_TRANSITION_INTERVAL_MS = 250;
export const MAX_COLOR_TRANSITION_INTERVAL_MS = 5000;

const parseBulbStatus = (message: Buffer): BulbStatus => {
  const response: unknown = JSON.parse(message.toString());
  if (typeof response !== "object" || response === null) {
    throw new Error("Invalid status response from bulb");
  }

  const responseObject = response as Record<string, unknown>;
  const apiError = responseObject.error;
  if (
    typeof apiError === "object" &&
    apiError !== null &&
    "message" in apiError &&
    typeof apiError.message === "string"
  ) {
    throw new Error(`Bulb API error: ${apiError.message}`);
  }

  const result = responseObject.result;
  let state = responseObject.state;

  if (typeof result === "object" && result !== null && "state" in result) {
    state = (result as Record<string, unknown>).state;
  } else if (typeof result === "boolean" || typeof result === "string") {
    state = result;
  }

  if (state === true || state === "on") {
    return "on";
  }
  if (state === false || state === "off") {
    return "off";
  }

  throw new Error("Bulb status response did not contain an on/off state");
};

export const turnOnBulb = async () => {
  const { ip, port } = getBulbAddress();
  const message = JSON.stringify({
    method: "setState",
    params: {
      state: true,
    },
  });
  const udpClient = dgram.createSocket("udp4");

  udpClient.on("message", (msg) => {
    console.log(`Received response from bulb: ${msg.toString()}`);
    udpClient.close();
  });
  udpClient.on("error", (err) => {
    console.error(`UDP client error: ${err}`);
    udpClient.close();
  });
  udpClient.on("close", () => {
    console.log("UDP client closed");
  });

  try {
    udpClient.send(message, port, ip);
  } catch (error) {
    console.log("Error turning on the bulb:", error);
  }
};

export const turnOffBulb = async () => {
  const { ip, port } = getBulbAddress();
  const message = JSON.stringify({
    method: "setState",
    params: {
      state: false,
    },
  });
  const udpClient = dgram.createSocket("udp4");

  udpClient.on("message", (msg) => {
    console.log(`Received response from bulb: ${msg.toString()}`);
    udpClient.close();
  });
  udpClient.on("error", (err) => {
    console.error(`UDP client error: ${err}`);
    udpClient.close();
  });
  udpClient.on("close", () => {
    console.log("UDP client closed");
  });

  try {
    udpClient.send(message, port, ip);
  } catch (error) {
    console.log("Error turning off the bulb:", error);
  }
};

export const getStatus = (): Promise<BulbStatus> => {
  const { ip, port } = getBulbAddress();
  const message = JSON.stringify({
    method: "getPilot",
    params: {},
  });
  const udpClient = dgram.createSocket("udp4");

  return new Promise((resolve, reject) => {
    let settled = false;
    const timeout = setTimeout(() => {
      finish(new Error("Timed out waiting for bulb status"));
    }, 3000);

    const finish = (error?: Error, status?: BulbStatus) => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timeout);
      udpClient.close();
      if (error) {
        reject(error);
      } else if (status) {
        resolve(status);
      }
    };

    udpClient.once("message", (response) => {
      try {
        finish(undefined, parseBulbStatus(response));
      } catch (error) {
        finish(
          error instanceof Error
            ? error
            : new Error("Unable to parse bulb status response"),
        );
      }
    });
    udpClient.once("error", (error) => finish(error));

    try {
      udpClient.send(message, port, ip, (error) => {
        if (error) {
          finish(error);
        }
      });
    } catch (error) {
      clearTimeout(timeout);
      reject(error);
    }
  });
};

export const setColor = async (
  r: number,
  g: number,
  b: number,
  dimming = 100,
) => {
  const valid = [r, g, b].every(
    (v) => Number.isInteger(v) && v >= 0 && v <= 255,
  );
  if (!valid) {
    throw new RangeError("r, g and b must be whole numbers from 0 to 255");
  }
  if (!Number.isInteger(dimming) || dimming < 0 || dimming > 100) {
    throw new RangeError("dimming must be a whole number from 0 to 100");
  }

  const { ip, port } = getBulbAddress();
  const message = JSON.stringify({
    method: "setPilot",
    params: { state: true, r, g, b, dimming },
  });
  const udpClient = dgram.createSocket("udp4");

  // close the socket if the bulb never replies
  const timeout = setTimeout(() => {
    console.error("Timed out waiting for bulb");
    udpClient.close();
  }, 3000);

  udpClient.on("message", (msg) => {
    console.log(`Received response from bulb: ${msg.toString()}`);
    udpClient.close();
  });
  udpClient.on("error", (err) => {
    console.error(`UDP client error: ${err}`);
    udpClient.close();
  });
  udpClient.on("close", () => {
    clearTimeout(timeout);
    console.log("UDP client closed");
  });

  udpClient.send(message, port, ip);
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const colors: [number, number, number][] = [
  [255, 0, 102], // Flamingo Pink
  [255, 94, 77], // Coral
  [255, 165, 0], // Tropical Orange
  [204, 255, 0], // Lime
  [0, 255, 127], // Spring Green
  [0, 230, 200], // Aqua
  [0, 191, 255], // Deep Sky Blue
  [75, 0, 130], // Indigo
  [186, 85, 211], // Orchid
  [255, 0, 102], // Back to Pink
];

export const blinkColors = async (rounds = 1, delayMs = 800) => {
  for (let round = 0; round < rounds; round++) {
    for (const [r, g, b] of colors) {
      await setColor(r, g, b);
      await sleep(delayMs);
      await turnOffBulb();
      await sleep(delayMs);
    }
  }
};

export const runMood = async (moodName: string) => {
  const mood = Object.hasOwn(moods, moodName) ? moods[moodName] : undefined;
  if (!mood) {
    throw new RangeError(`Unsupported mood: ${moodName}`);
  }

  for (let index = 0; index < mood.colors.length; index++) {
    const [r, g, b] = mood.colors[index]!;
    const [minDimming, maxDimming] = mood.dimming;
    const dimming =
      Math.floor(Math.random() * (maxDimming - minDimming + 1)) + minDimming;

    await setColor(r, g, b, dimming);
    if (index < mood.colors.length - 1) {
      await sleep(mood.interval);
    }
  }
};

export const runColorTransition = async (
  colors: readonly { r: number; g: number; b: number }[],
  durationSeconds: number,
  intervalMs = 1000,
  dimming = 100,
) => {
  if (
    !Number.isInteger(durationSeconds) ||
    durationSeconds < 1 ||
    durationSeconds > MAX_COLOR_TRANSITION_SECONDS
  ) {
    throw new RangeError(
      `durationSeconds must be a whole number from 1 to ${MAX_COLOR_TRANSITION_SECONDS}`,
    );
  }
  if (
    !Number.isInteger(intervalMs) ||
    intervalMs < MIN_COLOR_TRANSITION_INTERVAL_MS ||
    intervalMs > MAX_COLOR_TRANSITION_INTERVAL_MS
  ) {
    throw new RangeError(
      `intervalMs must be a whole number from ${MIN_COLOR_TRANSITION_INTERVAL_MS} to ${MAX_COLOR_TRANSITION_INTERVAL_MS}`,
    );
  }
  if (
    colors.length < 2 ||
    colors.some(
      ({ r, g, b }) =>
        ![r, g, b].every(
          (component) =>
            Number.isInteger(component) && component >= 0 && component <= 255,
        ),
    )
  ) {
    throw new RangeError("colors must contain at least two valid RGB colors");
  }

  const endTime = Date.now() + durationSeconds * 1000;
  for (let index = 0; Date.now() < endTime; index++) {
    const { r, g, b } = colors[index % colors.length]!;
    await setColor(r, g, b, dimming);
    const remainingMs = endTime - Date.now();
    if (remainingMs > 0) {
      await sleep(Math.min(intervalMs, remainingMs));
    }
  }
};

const sendMood = (r: number, g: number, b: number, dimming: number) => {
  const { ip, port } = getBulbAddress();
  const message = JSON.stringify({
    method: "setPilot",
    params: { state: true, r, g, b, dimming },
  });
  const udpClient = dgram.createSocket("udp4");

  udpClient.send(message, port, ip, (error) => {
    if (error) console.error("Could not set the mood:", error);
    udpClient.close();
  });
};

export const romanticMode = async (minutes = 30) => {
  const shades: [number, number, number][] = [
    [255, 0, 40], // deep rose
    [255, 20, 0], // warm red
    [255, 80, 10], // candle amber
    [255, 40, 90], // soft pink
  ];
  const endTime = Date.now() + minutes * 60_000;

  for (let step = 0; Date.now() < endTime; step++) {
    const [r, g, b] = shades[Math.floor(step / 8) % shades.length]!;
    const dimming = Math.round(35 + 15 * Math.sin((step * Math.PI) / 4));
    sendMood(r, g, b, dimming); // brightness moves between 20 and 50
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
};

export const horrorMode = async (minutes = 5) => {
  const wait = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));
  const random = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;
  const endTime = Date.now() + minutes * 60_000;

  while (Date.now() < endTime) {
    const scare = Math.random();

    if (scare < 0.6) {
      // uneasy, sickly green glow
      sendMood(40, 120, 30, random(10, 30));
      await wait(random(600, 2000));
    } else if (scare < 0.85) {
      // sudden blackout
      await turnOffBulb();
      await wait(random(800, 3000));
    } else {
      // something is there...
      sendMood(255, 0, 0, 100);
      await wait(random(400, 900));
      sendMood(60, 0, 80, 10); // fade into dark purple
      await wait(random(1000, 2500));
    }
  }

  await turnOffBulb();
};
