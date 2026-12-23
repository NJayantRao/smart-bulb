import dgram from "dgram";
import dotenv from "dotenv";

dotenv.config();

const bulbIP = process.env.BULB_IP!;
const bulbPort = Number(process.env.BULB_PORT!);

type BulbStatus = "on" | "off";

// Sends one command, waits for one reply, and always cleans up the socket
const sendCommand = (method: string, params: object = {}): Promise<any> =>
  new Promise((resolve, reject) => {
    const client = dgram.createSocket("udp4");
    let done = false;

    const finish = (settle: () => void) => {
      if (done) return;
      done = true;
      clearTimeout(timeout);
      client.close();
      settle();
    };
    const fail = (error: unknown) => finish(() => reject(error));
    const timeout = setTimeout(
      () => fail(new Error(`Timed out waiting for bulb (${method})`)),
      3000,
    );

    client.once("message", (msg) => {
      try {
        const response = JSON.parse(msg.toString());
        if (response.error) {
          throw new Error(`Bulb API error: ${response.error.message}`);
        }
        finish(() => resolve(response));
      } catch (error) {
        fail(error);
      }
    });
    client.once("error", fail);

    try {
      const message = JSON.stringify({ method, params });
      client.send(message, bulbPort, bulbIP, (error) => {
        if (error) fail(error);
      });
    } catch (error) {
      fail(error);
    }
  });

const setState = async (state: boolean): Promise<void> => {
  await sendCommand("setState", { state });
};

export const turnOnBulb = () => setState(true);
export const turnOffBulb = () => setState(false);

export const getStatus = async (): Promise<BulbStatus> => {
  const { result, state: topState } = await sendCommand("getPilot");
  const state =
    typeof result === "boolean" || typeof result === "string"
      ? result
      : (result?.state ?? topState);

  if (state === true || state === "on") return "on";
  if (state === false || state === "off") return "off";
  throw new Error("Bulb status response did not contain an on/off state");
};