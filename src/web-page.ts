export const usagePage = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#66CCFF">
  <meta name="description" content="SingBoxMixed 使用说明与配置链接生成器">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%2366CCFF'/%3E%3Cpath d='M17 19h30l9 16-24 20L8 35z' fill='none' stroke='%2308334A' stroke-width='5' stroke-linejoin='round'/%3E%3C/svg%3E">
  <title>SingBoxMixed 使用指南</title>
  <style>
    :root { --primary:#66CCFF; --primary-deep:#168CC2; --ink:#153247; --muted:#5D7585; --line:#CFEAF7; --surface:#F7FCFF; --card:#FFFFFF; --success:#1F9D73; color-scheme:light; }
    * { box-sizing:border-box; }
    html { scroll-behavior:smooth; }
    body { margin:0; font-family:Inter,"PingFang SC","Microsoft YaHei",system-ui,sans-serif; color:var(--ink); background:var(--surface); line-height:1.7; }
    a { color:inherit; }
    button,input { font:inherit; }
    .container { width:min(1120px,calc(100% - 40px)); margin-inline:auto; }
    .nav { position:sticky; top:0; z-index:10; background:rgba(247,252,255,.9); border-bottom:1px solid rgba(207,234,247,.9); backdrop-filter:blur(16px); }
    .nav-inner { min-height:68px; display:flex; align-items:center; justify-content:space-between; gap:24px; }
    .brand { display:flex; align-items:center; gap:12px; font-weight:800; text-decoration:none; letter-spacing:-.02em; }
    .brand-mark { width:38px; height:38px; display:grid; place-items:center; border-radius:12px; background:var(--primary); color:#08324A; box-shadow:0 8px 22px rgba(22,140,194,.2); }
    .brand-mark svg,.icon svg { width:20px; height:20px; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
    .nav-links { display:flex; gap:24px; }
    .nav-links a { color:var(--muted); text-decoration:none; font-size:14px; font-weight:650; }
    .nav-links a:hover { color:var(--primary-deep); }
    .hero { position:relative; overflow:hidden; padding:88px 0 72px; background:linear-gradient(135deg,#F7FCFF 0%,#E3F6FF 55%,#C8EEFF 100%); }
    .hero::after { content:""; position:absolute; width:440px; height:440px; right:-130px; top:-180px; border-radius:50%; background:rgba(102,204,255,.35); filter:blur(6px); }
    .hero-grid { position:relative; z-index:1; display:grid; grid-template-columns:1.18fr .82fr; align-items:center; gap:64px; }
    .eyebrow { display:inline-flex; align-items:center; gap:8px; padding:6px 11px; border-radius:99px; color:#0877A9; background:rgba(102,204,255,.2); font-size:13px; font-weight:750; }
    h1 { margin:18px 0 18px; max-width:680px; font-size:clamp(42px,6vw,70px); line-height:1.06; letter-spacing:-.055em; }
    h1 span { color:var(--primary-deep); }
    .lead { max-width:650px; margin:0; color:var(--muted); font-size:18px; }
    .hero-actions { display:flex; flex-wrap:wrap; gap:12px; margin-top:30px; }
    .btn { min-height:46px; display:inline-flex; align-items:center; justify-content:center; gap:9px; padding:0 18px; border:1px solid var(--line); border-radius:12px; background:var(--card); color:var(--ink); text-decoration:none; font-weight:750; cursor:pointer; transition:.2s ease; }
    .btn:hover { transform:translateY(-2px); box-shadow:0 10px 25px rgba(22,140,194,.14); }
    .btn-primary { border-color:var(--primary); background:var(--primary); color:#07334A; }
    .visual { padding:24px; border:1px solid rgba(255,255,255,.75); border-radius:28px; background:rgba(255,255,255,.58); box-shadow:0 28px 70px rgba(22,140,194,.18); backdrop-filter:blur(12px); }
    .visual-top { display:flex; gap:7px; margin-bottom:22px; }
    .dot { width:9px; height:9px; border-radius:50%; background:#A8DDF5; }
    .flow { display:grid; gap:13px; }
    .flow-row { display:flex; align-items:center; gap:13px; padding:15px; border-radius:16px; background:#fff; box-shadow:0 7px 20px rgba(30,91,119,.07); }
    .flow-row strong { display:block; font-size:14px; }
    .flow-row small { display:block; color:var(--muted); }
    .icon { flex:0 0 auto; width:40px; height:40px; display:grid; place-items:center; border-radius:12px; background:#E1F6FF; color:#0877A9; }
    .flow-line { width:2px; height:17px; margin:-6px 0 -6px 34px; background:var(--primary); }
    section { padding:84px 0; }
    .section-alt { background:#fff; }
    .section-head { max-width:680px; margin-bottom:36px; }
    .section-kicker { color:var(--primary-deep); font-weight:800; font-size:13px; letter-spacing:.1em; text-transform:uppercase; }
    h2 { margin:7px 0 10px; font-size:clamp(30px,4vw,43px); line-height:1.18; letter-spacing:-.035em; }
    h3 { margin:0 0 8px; font-size:20px; }
    .section-head p,.card p { margin:0; color:var(--muted); }
    .steps { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; counter-reset:step; }
    .card { border:1px solid var(--line); border-radius:20px; background:var(--card); padding:26px; box-shadow:0 12px 36px rgba(38,104,135,.07); }
    .step { counter-increment:step; }
    .step::before { content:"0" counter(step); display:block; margin-bottom:28px; color:var(--primary-deep); font-size:13px; font-weight:850; letter-spacing:.08em; }
    code { padding:2px 6px; border-radius:6px; color:#076F9F; background:#E5F7FF; font-family:"Cascadia Code",Consolas,monospace; font-size:.9em; }
    .command { position:relative; margin-top:16px; padding:15px 46px 15px 16px; overflow:auto; border-radius:12px; background:#102B3A; color:#DDF5FF; font-family:"Cascadia Code",Consolas,monospace; font-size:13px; white-space:nowrap; }
    .generator { display:grid; grid-template-columns:.9fr 1.1fr; gap:28px; align-items:start; }
    .form-card { padding:30px; border-radius:24px; background:#102F40; color:#F2FBFF; box-shadow:0 24px 60px rgba(16,47,64,.18); }
    .form-card h3 { font-size:25px; }
    .form-card > p { color:#B8D3DF; }
    .field { margin-top:20px; }
    label { display:block; margin-bottom:7px; font-size:13px; font-weight:750; }
    input { width:100%; min-height:48px; padding:0 14px; border:1px solid #527080; border-radius:11px; background:#183E52; color:#fff; outline:none; }
    input:focus { border-color:var(--primary); box-shadow:0 0 0 3px rgba(102,204,255,.2); }
    input::placeholder { color:#8EB0C0; }
    .form-actions { display:flex; gap:10px; margin-top:20px; }
    .result { margin-top:18px; padding:14px; border:1px solid #3C6275; border-radius:12px; color:#CDE8F5; background:#153747; overflow-wrap:anywhere; font-size:13px; }
    .result strong { display:block; margin-bottom:4px; color:#fff; }
    .status { min-height:24px; margin-top:8px; color:var(--primary); font-size:13px; }
    .feature-list { display:grid; gap:14px; }
    .feature { display:flex; gap:15px; padding:18px 0; border-bottom:1px solid var(--line); }
    .feature:last-child { border-bottom:0; }
    .feature p { margin:2px 0 0; color:var(--muted); }
    .tags { display:flex; flex-wrap:wrap; gap:9px; margin-top:14px; }
    .tag { padding:5px 10px; border-radius:99px; color:#0877A9; background:#E4F7FF; font-size:12px; font-weight:750; }
    .callout { display:flex; gap:15px; margin-top:22px; padding:18px; border-left:4px solid var(--primary); border-radius:0 12px 12px 0; background:#EAF9FF; }
    footer { padding:30px 0; border-top:1px solid var(--line); color:var(--muted); font-size:13px; }
    .footer-inner { display:flex; justify-content:space-between; gap:16px; }
    @media (max-width:820px) { .hero-grid,.generator { grid-template-columns:1fr; } .visual { max-width:560px; } .steps { grid-template-columns:1fr; } .nav-links { display:none; } }
    @media (max-width:520px) { .container { width:min(100% - 28px,1120px); } .hero { padding:58px 0; } section { padding:64px 0; } h1 { font-size:42px; } .hero-actions,.form-actions { flex-direction:column; } .btn { width:100%; } .form-card,.card { padding:22px; } .footer-inner { flex-direction:column; } }
    @media (prefers-reduced-motion:reduce) { html { scroll-behavior:auto; } * { transition:none !important; } }
  </style>
</head>
<body>
  <nav class="nav" aria-label="主导航"><div class="container nav-inner">
    <a class="brand" href="#top"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 3h10l4 7-9 11L3 10z"/><path d="m3 10 9 3 9-3M7 3l5 10 5-10"/></svg></span>SingBoxMixed</a>
    <div class="nav-links"><a href="#quick-start">快速开始</a><a href="#generator">生成链接</a><a href="#advanced">进阶配置</a></div>
  </div></nav>
  <main id="top">
    <header class="hero"><div class="container hero-grid">
      <div><span class="eyebrow">sing-box 配置合并服务</span><h1>一次请求，得到<span>可用配置</span></h1><p class="lead">获取远程订阅节点，自动筛选信息项并合并到本地模板。下面的步骤能帮你快速启动服务并生成配置地址。</p>
        <div class="hero-actions"><a class="btn btn-primary" href="#quick-start">开始使用</a><a class="btn" href="#generator">生成请求链接</a></div>
      </div>
      <div class="visual" aria-label="配置处理流程示意"><div class="visual-top"><i class="dot"></i><i class="dot"></i><i class="dot"></i></div><div class="flow">
        <div class="flow-row"><span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg></span><div><strong>远程订阅</strong><small>读取 sing-box JSON 配置</small></div></div><i class="flow-line"></i>
        <div class="flow-row"><span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 5h16M7 12h10M10 19h4"/></svg></span><div><strong>筛选与合并</strong><small>归类节点，写入本地模板</small></div></div><i class="flow-line"></i>
        <div class="flow-row"><span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12l4 4L19 6"/></svg></span><div><strong>完整配置</strong><small>返回可直接使用的 JSON</small></div></div>
      </div></div>
    </div></header>
    <section id="quick-start"><div class="container"><div class="section-head"><span class="section-kicker">Quick start</span><h2>三步完成配置</h2><p>需要 Bun 运行时，以及一个返回 sing-box JSON 配置的远程地址。</p></div>
      <div class="steps"><article class="card step"><h3>安装依赖</h3><p>在项目根目录安装锁定的 Bun 依赖。</p><div class="command">bun install</div></article><article class="card step"><h3>启动服务</h3><p>开发模式会监听源码变更，默认绑定本机 3000 端口。</p><div class="command">bun run dev</div></article><article class="card step"><h3>请求配置</h3><p>把远程订阅地址作为 <code>url</code> 参数传入接口。</p><div class="command">GET /api/config?url=...</div></article></div>
    </div></section>
    <section id="generator" class="section-alt"><div class="container generator">
      <div><div class="section-head"><span class="section-kicker">Request builder</span><h2>生成配置请求链接</h2><p>填写订阅地址后，可复制生成的接口地址或直接在新窗口打开。过滤表达式用于追加识别套餐、公告等信息节点。</p></div>
        <div class="feature-list"><div class="feature"><span class="icon">1</span><div><strong>必填订阅地址</strong><p>远程响应需为包含 <code>outbounds</code> 的 sing-box JSON。</p></div></div><div class="feature"><span class="icon">2</span><div><strong>可选过滤规则</strong><p>支持 JavaScript 正则片段，例如 <code>公告|维护</code>。</p></div></div></div>
      </div>
      <form class="form-card" id="builder"><h3>配置链接</h3><p>参数只在浏览器本地组合，不会提前发送。</p><div class="field"><label for="url">远程配置地址</label><input id="url" name="url" type="url" required placeholder="https://example.com/subscription.json" autocomplete="url"></div><div class="field"><label for="filter">附加过滤表达式（可选）</label><input id="filter" name="filter" placeholder="公告|维护"></div><div class="form-actions"><button class="btn btn-primary" type="submit">生成链接</button><button class="btn" id="copy" type="button">复制链接</button></div><div class="result" id="result"><strong>请求地址</strong><span id="result-url">请先填写远程配置地址</span></div><div class="status" id="status" aria-live="polite"></div></form>
    </div></section>
    <section id="advanced"><div class="container"><div class="section-head"><span class="section-kicker">Advanced</span><h2>按需要定制</h2><p>默认模板已覆盖常用 DNS、入站和规则集配置，也可以通过工作目录中的文件覆盖。</p></div>
      <div class="steps"><article class="card"><span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM14 3v5h5"/></svg></span><h3>自定义模板</h3><p>在程序工作目录创建 <code>config.json</code>。不存在时自动使用内置模板。</p><div class="tags"><span class="tag">切换 → 普通节点</span><span class="tag">GLOBAL → 全部节点</span><span class="tag">信息 → 信息节点</span></div></article><article class="card"><span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 9 4 12l4 3M16 9l4 3-4 3M14 5l-4 14"/></svg></span><h3>接口参数</h3><p><code>url</code> 为必填远程地址，<code>filter</code> 为可选正则片段。旧版根路径查询仍兼容。</p></article><article class="card"><span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg></span><h3>构建 OpenWrt</h3><p>执行 <code>bun run build:openwrt</code>，输出 Linux x64 musl 单文件程序。</p></article></div>
      <div class="callout"><span class="icon" aria-hidden="true">!</span><div><strong>部署建议</strong><div>接口可以请求任意 URL。请保持本地监听，并在反向代理层增加访问控制与参数校验。</div></div></div>
    </div></section>
  </main>
  <footer><div class="container footer-inner"><span>SingBoxMixed · 配置合并服务</span><span>默认监听 127.0.0.1:3000</span></div></footer>
  <script>
    const form=document.getElementById('builder'); const urlInput=document.getElementById('url'); const filterInput=document.getElementById('filter'); const result=document.getElementById('result-url'); const status=document.getElementById('status'); let generated='';
    function build(){ if(!urlInput.reportValidity()) return ''; const params=new URLSearchParams({url:urlInput.value.trim()}); if(filterInput.value.trim()) params.set('filter',filterInput.value.trim()); return location.origin+'/api/config?'+params.toString(); }
    form.addEventListener('submit',function(event){ event.preventDefault(); generated=build(); if(!generated)return; result.textContent=generated; status.textContent='链接已生成'; });
    document.getElementById('copy').addEventListener('click',async function(){ if(!generated){ generated=build(); if(!generated)return; result.textContent=generated; } try{ await navigator.clipboard.writeText(generated); status.textContent='已复制到剪贴板'; }catch{ status.textContent='无法自动复制，请手动选择链接'; } });
  </script>
</body>
</html>`;
