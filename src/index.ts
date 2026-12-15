import { createApp } from "./app";
import getLogger from "./util/logger";
const log = getLogger();
const app = createApp().listen({
  port: 3000,
  hostname: "127.0.0.1",
});

log.info(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
