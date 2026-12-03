import pino from "pino";

let logger =
  Bun.env.NODE_ENV === "prod"
    ? pino({ name: "SingBoxMixed" })
    : pino(
        pino.transport({
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:standard",
            ignore: "pid,hostname",
          },
        }),
      );
export default function getLogger() {
  return logger;
}
