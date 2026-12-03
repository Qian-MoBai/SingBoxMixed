import pino from "pino";
export default function getLogger() {
  if (Bun.env.NODE_ENV === "prod") return pino();
  return pino({
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "SYS:standard",
        ignore: "pid,hostname",
      },
    },
  });
}
