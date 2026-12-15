import pino from "pino";
const isProd = Bun.env.NODE_ENV === "prod";

const logger = pino({
  level: isProd ? "info" : "debug",
  name: "SingBoxMixed",
  transport: isProd
    ? undefined
    : {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:yyyy-mm-dd HH:MM:ss",
          ignore: "pid,hostname",
        },
      },
});
export default function getLogger() {
  return logger;
}
