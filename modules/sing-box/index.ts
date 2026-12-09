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
      return mergeConfig(partitionConfig(config, filter));
    }
  } catch (e) {
    return "Error: " + e;
  }
}

function partitionConfig(
  config: SingBoxConfig,
  filter?: string,
): SingBoxConfig["outbounds"] {
  let groupStr = /selector|urltest|direct|block/;
  let filterStr =
    /套餐|到期|有效|剩余|版本|已用|过期|失联|测试|官方|网址|备用|群|TEST|客服|网站|获取|订阅|流量|机场|下次|官址|联系|邮箱|工单|学术|USE|USED|TOTAL|EXPIRE|EMAIL|如果|更新/;
  let nodeList = config.outbounds
    // 过滤选择组
    .filter((outbound) => {
      return !groupStr.test(outbound.type);
    })
    // 过滤机场信息节点
    .filter((outbound) => {
      return !filterStr.test(outbound.tag);
    })
    // 自定义过滤节点
    .filter((outbound) => {
      if (!filter) return true;
      return !new RegExp(filter).test(outbound.tag);
    });
  return nodeList;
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
async function mergeConfig(nodeList: SingBoxConfig["outbounds"]) {
  let nodeNameList: string[] = [];
  let config = structuredClone(await getTemplate());
  // 获取节点名称
  nodeList.forEach((node) => {
    nodeNameList.push(node.tag);
  });
  log.info(`共${nodeNameList.length}个节点`);
  let outbounds = config.outbounds;
  outbounds.forEach((outbound) => {
    if (outbound.tag.includes("切换")) outbound.outbounds = nodeNameList;
    if (outbound.tag.includes("GLOBAL")) {
      outbound.outbounds = ["direct", ...nodeNameList];
    }
  });
  outbounds.push(...nodeList);
  config.outbounds = outbounds;
  return config;
}
