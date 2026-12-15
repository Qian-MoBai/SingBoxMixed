import { Elysia, t } from "elysia";
import { getRemoteSingBoxConfig } from "./modules/sing-box";
import getLogger from "./util/logger";
const log = getLogger();

const app = new Elysia()
  .get(
    "/",
    ({ query, request }) => {
      if (!query.url) {
        return new Response("url is required", {
          status: 422,
        });
      }
      return getRemoteSingBoxConfig(query.url, query.filter);
    },
    {
      query: t.Object({
        url: t.String(),
        filter: t.Optional(t.String()),
      }),
    },
  )
  .onError(({ code, error }) => {
    log.error(`${code} ${error}`);
  })
  .listen({
    port: 3000,
    hostname: "127.0.0.1",
  });

log.info(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
