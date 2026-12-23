import dotenv from "dotenv";

dotenv.config();
const ENV = {
  BULB_IP: process.env.BULB_IP!,
  BULB_PORT: Number(process.env.BULB_PORT!),
  PORT: Number(process.env.PORT!),
};
export default ENV;
