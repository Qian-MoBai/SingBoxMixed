import { Elysia, t } from "elysia";
import { getRemoteSingBoxConfig } from "./modules/sing-box";
import getLogger from "./util/logger";
import { usagePage } from "./web-page";
const log = getLogger();
const configQuery = t.Object({
  url: t.String(),
  filter: t.Optional(t.String()),
});

export function createApp() {
  return new Elysia()
    .get(
      "/",
      ({ query, redirect }) => {
        if (query.url) return getRemoteSingBoxConfig(query.url, query.filter);
        return new Response(usagePage, {
          headers: { "content-type": "text/html; charset=utf-8" },
        });
      },
      {
        query: t.Object({
          url: t.Optional(t.String()),
          filter: t.Optional(t.String()),
        }),
      },
    )
    .get(
      "/api/config",
      ({ query }) => getRemoteSingBoxConfig(query.url, query.filter),
      { query: configQuery },
    )
    .onError(({ code, error }) => {
      log.error(`${code} ${error}`);
    });
}
