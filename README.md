# SingBoxMixed

SingBoxMixed 是一个基于 [Bun](https://bun.sh/) 与 [Elysia](https://elysiajs.com/) 的轻量级 sing-box 配置合并服务。它从远程地址获取 sing-box JSON 配置，筛选其中的代理节点与订阅信息节点，并将它们合并到本地配置模板后返回。

## 功能特性

- 获取远程 sing-box JSON 配置
- 自动排除远程配置中的 `selector`、`urltest`、`direct` 和 `block` 出站
- 将套餐、流量、到期时间等信息节点单独归类
- 支持通过 `filter` 参数追加节点标签过滤规则
- 自动更新模板中的切换、全局和订阅信息分组
- 支持使用项目根目录下的 `config.json` 覆盖内置模板
- 支持编译为适用于 OpenWrt 的 Linux x64 musl 单文件程序

## 工作原理

服务收到请求后会依次执行以下操作：

1. 使用 sing-box User-Agent 请求 `url` 指向的远程配置。
2. 从远程配置的 `outbounds` 中排除代理组和直连、拦截出站。
3. 按内置关键词及可选的 `filter` 表达式识别订阅信息节点。
4. 将普通节点与信息节点追加到配置模板的 `outbounds`。
5. 按模板中的出站标签更新分组：
   - 标签包含 `切换`：填入全部普通节点。
   - 标签包含 `GLOBAL`：填入 `direct` 和全部普通节点。
   - 标签包含 `信息`：填入全部订阅信息节点。
6. 返回合并后的 JSON 配置。

## 环境要求

- [Bun](https://bun.sh/) 运行时
- 一个返回 sing-box JSON 配置的远程地址；配置中需包含 `outbounds` 数组

## 安装与运行

安装依赖：

```bash
bun install
```

启动开发服务器：

```bash
bun run dev
```

服务默认监听 `127.0.0.1:3000`。开发模式会监听源码变化并自动重启。

## API

### 合并远程配置

```http
GET /?url=<远程配置地址>&filter=<可选过滤表达式>
```

| 参数 | 必填 | 说明 |
| --- | --- | --- |
| `url` | 是 | 返回 sing-box JSON 配置的远程 HTTP(S) 地址 |
| `filter` | 否 | 追加到内置节点标签过滤规则中的 JavaScript 正则表达式片段 |

推荐使用 URL 编码传递参数：

```bash
curl --get "http://127.0.0.1:3000/" \
  --data-urlencode "url=https://example.com/subscription.json"
```

追加自定义过滤规则：

```bash
curl --get "http://127.0.0.1:3000/" \
  --data-urlencode "url=https://example.com/subscription.json" \
  --data-urlencode "filter=公告|维护"
```

请求成功时，接口直接返回合并后的 sing-box JSON 配置。远程请求或配置处理失败时，接口返回以 `Error:` 开头的错误信息。

> `filter` 会参与正则表达式构造。若值来自不受信任的输入，请先校验其内容，避免无效或开销过高的表达式。

## 自定义配置模板

默认模板位于 [`config/1.14.json`](config/1.14.json)。如需覆盖默认模板，请在程序的工作目录创建 `config.json`：

```text
SingBoxMixed/
├── config.json
└── ...
```

程序处理请求时会优先读取该文件；文件不存在时使用内置模板。`config.json` 已被 Git 忽略，适合保存本地部署配置。

为了让节点分组自动填充，自定义模板的 `outbounds` 标签需遵循以下约定：

| 标签包含 | 自动写入的出站 |
| --- | --- |
| `切换` | 全部普通代理节点 |
| `GLOBAL` | `direct` 与全部普通代理节点 |
| `信息` | 全部订阅信息节点 |

## 构建 OpenWrt 可执行文件

执行：

```bash
bun run build:openwrt
```

构建脚本面向 `bun-linux-x64-musl`，输出文件为：

```text
dist/SingBoxMixed
```

目标设备需为 Linux x86_64 架构。其他架构需要调整 `package.json` 中的 Bun 编译目标。

生产环境可设置 `NODE_ENV=prod`，使日志使用结构化 JSON 输出。

## 项目结构

```text
.
├── config/
│   └── 1.14.json          # 内置 sing-box 配置模板
├── modules/
│   └── sing-box/index.ts  # 节点筛选与配置合并逻辑
├── src/
│   └── index.ts           # HTTP 服务入口
├── util/
│   ├── logger.ts          # 日志配置
│   └── request.ts         # 远程配置请求
├── package.json
└── tsconfig.json
```

## 安全提示

接口会请求 `url` 参数指定的地址，因此不应直接暴露给不受信任的公网客户端。部署时建议保持本地监听，并通过带有访问控制和参数校验的反向代理提供服务。
