import { getSingBoxConfig } from "../../util/request";
import Config from "../../config/1.14.json";
import getLogger from "../../util/logger";
const log = getLogger();

type SingBoxConfig = typeof Config;
export async function getRemoteSingBoxConfig(url: string, filter?: string) {
  try {
    let response = await getSingBoxConfig(url);
    if (response.status == 200) {
      let config = await response.json();
      return mergeConfig(filterConfig(config, filter));
    }
  } catch (e) {
    return "Error: " + e;
  }
}

function filterConfig(
  config: SingBoxConfig,
  filter?: string,
): Map<string, SingBoxConfig["outbounds"]> {
  let groupReg = /selector|urltest|direct|block/;
  let filterReg =
    /套餐|到期|有效|剩余|版本|已用|过期|失联|测试|官方|网址|备用|群|TEST|客服|网站|获取|订阅|流量|机场|下次|官址|联系|邮箱|工单|学术|USE|USED|TOTAL|EXPIRE|EMAIL|如果|更新/;
  if (filter) filterReg = new RegExp(`${filterReg.source}|${filter}}`);
  // 获取信息节点
  let infoList = config.outbounds.filter((outbound) =>
    filterReg.test(outbound.tag),
  );
  let nodeList = config.outbounds
    // 过滤选择组
    .filter((outbound) => !groupReg.test(outbound.type))
    // 过滤信息节点
    .filter((outbound) => !infoList.includes(outbound));
  return new Map().set("node", nodeList).set("info", infoList);
}
/**
 * 获取模板文件
 * @returns
 */
async function getTemplate(): Promise<SingBoxConfig> {
  let file = Bun.file("config.json");
  if (await file.exists()) {
    log.info("已找到配置文件");
    return await file.json();
  } else {
    log.info("未找到配置文件，使用默认配置");
    return Config;
  }
}
async function mergeConfig(nodeMap: Map<string, SingBoxConfig["outbounds"]>) {
  let nodeTagList: string[] = [];
  let infoTagList: string[] = [];
  let config = structuredClone(await getTemplate());
  let outbounds = config.outbounds;
  // 获取节点名称
  nodeMap.get("node")?.forEach((node) => {
    nodeTagList.push(node.tag);
    outbounds.push(node);
  });
  log.debug(`节点列表: ${nodeTagList.join("|")}`);
  log.info(`节点总数: ${nodeTagList.length}`);
  nodeMap.get("info")?.forEach((node) => {
    infoTagList.push(node.tag);
    outbounds.push(node);
  });
  outbounds.forEach((outbound) => {
    if (outbound.tag.includes("切换")) outbound.outbounds = nodeTagList;
    if (outbound.tag.includes("GLOBAL"))
      outbound.outbounds = ["direct", ...nodeTagList];
    if (outbound.tag.includes("信息")) outbound.outbounds = infoTagList;
  });
  config.outbounds = outbounds;
  return config;
}
