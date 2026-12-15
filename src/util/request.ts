/* 获取 Sing-box 配置 */
export function getSingBoxConfig(url: string) {
  let headers = new Headers();
  headers.append("Content-Type", "application/json");
  headers.append("User-Agent", "sing-box/1.12.25");

  return fetch(url, {
    method: "GET",
    headers: headers,
    cache: "no-cache",
  });
}
