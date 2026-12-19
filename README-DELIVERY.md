# 官网重构包 · 使用说明

## 覆盖关系
【覆盖】css/style.css、index.html、chert/index.html、chert/wpf/index.html、chert/android/index.html
【新增】changelog/、404.html、_headers、launcher/config.json、js/site-i18n.js、js/layout.js、js/embers.js、js/seasonal.js、js/release.js
【保留勿动】js/i18n.js（旧页面 /sr/ /join/ 仍在用）、js/download.js、js/particles.js、favicon.svg、robots.txt、sitemap.xml、BingSiteAuth.xml、chert-upgrade/（datapack-conflict-rules.json 仍被客户端读取）、chert/wpf/ui-preview.html、join/、sr/

## 本次解决的问题
1. 版本号零硬编码：全部页面从 /RLRS-update/latest.json 注入（release.js / changelog 内联脚本）；chert-launcher.github.io 已停用并入本站
2. .NET 8/10 不一致：统一输出 .NET 10（release.js 中 runtime 字段，唯一修改点）
3. 品牌统一：RLRS Studio · REMIX 激越工作室
4. 新增 changelog 页（download.js 注释里的待办）
5. 新增 404
6. 导航/页脚单源化：js/layout.js 注入，以后改导航只改一个文件
7. 节日系统上线：launcher/config.json + seasonal.js，自动换强调色、火星粒子色、顶部横幅

## 背景新样式
极光渐变光斑 + 点阵网格 + 上升金色火星粒子（尊重 prefers-reduced-motion）。
旧星座粒子 particles.js 保留未用，想换回把 canvas 的 id 换回去即可。

## 上线步骤
1. git tag before-redesign 备份
2. 本包内容覆盖到仓库根目录
3. git status 核对【保留勿动】列表未被修改
4. push → GitHub Pages 与 CF Pages 自动部署
5. 检查 /、/chert/、/changelog/、/chert/android/、404

## 已知事项
- 语言切换：新页面用 site-i18n.js（键 rlrs-site-lang），旧页面用 i18n.js，两者暂不同步，过渡期可接受
- /sr/、/join/ 仍是旧版式，视觉略不统一，下次迭代再重构
- sitemap.xml 建议加入 /changelog/

## 2026-12-19 产品官网上线（/chert/ /basalt/ /breccia/ /stratic/）
- 统一更新源：/RLRS-update/latest.json（Chert，含 wpf/linux/android）、basalt.json、breccia.json、stratic.json；下载主源 CNB Release 直链，GitHub Release 作为备用镜像。
- 新增页面：/basalt/、/breccia/、/stratic/；/chert/ 重写为正式产品页（1:1 预览保留在 /chert/preview.html）。
- 新增资源：css/product.css、js/product-page.js、js/pages-i18n.js（简体中文 + English；由 site-i18n.js 合并）、各产品目录下 icon/favicon 与 assets 截图。
- 导航与页脚全部回到本站（/chert/ 等），不再引用 chert-launcher.github.io；首页产品卡链接到对应产品页。
- 每页包含风险与免责、已知限制、环境要求与双端反馈（GitHub Issues 优先，CNB Issues 备用）。
- 缓存版本号统一更新为 ?v=20261219。

## 2026-12-20 回退与修复
- Chert 2.6.0 为内测版本不对外分发：GitHub Release v2.6.0 的 6 个安装包已删除、标记 prerelease 并注明内测；对外分发与更新源（latest.json / chert-upgrade/latest.json / 旧站 latest.json）统一回退到 2.5.6（CNB 直链 + GitHub 镜像）。
- /chert/ 改为 2.5.6 下载；hero 与预览区改为真实 Chert Launcher 2.5.6 实机截图（ui-game / ui-download / ui-settings / ui-accounts），不再展示 HTML 预览截图。
- Breccia 修复启动崩溃（Assets/breccia.ico 改为 DIB/BMP 帧，WPF Window.Icon 可正常解码），发布 1.3.1（CNB + GitHub），breccia.json、页面与首页标签同步到 1.3.1。
- Stratic 0.7.0：Release 资产（CNB 与 GitHub 同一文件，SHA256 cb3caf06…c973bf93，7,773,664 字节）经核验已用 CN=RLRS-Studio 证书 Authenticode 签名（含 DigiCert 时间戳），无需重发；修正 stratic.json 与 /stratic/ 静态兜底里误写成未签名构建的旧 size/sha256（7,766,528 / 2a87a4f3…），并在说明中注明已签名。
- 新增 `/agate/` 产品页（Agate 玛瑙 0.7 内测中，不提供下载）：素材来自用户提供的 11 张 Android 真机截图（com.agate.app），取 8 张进入真机实拍图库，另 3 张合成首屏 hero.png；首页 Agate 卡片与页脚（foot.p8）已链到 /agate/；ai-assistant 状态同步为「0.7 内测中」。站点提交 a5a7c11，线上 /agate/、assets、icon.svg 均 200。
- 删除首页 Agate 卡片简介里与事实不符的「内置云端 AI 专精文件操作」（四语言 home.agate.d + index.html 静态兜底），只保留本地文件管理与 libgit2 深度集成；全部页面静态资源版本号 `?v=20261220a`→`20261220b`。

- Agate 0.7 正式发布（v0.7 Release，2026-12-20）：Release 资产 com.agate.app-Signed.apk（71.70 MB，SHA256 d320be57…cc85，Android v2+v3 签名 CN=Agate）与 AAB、分离式 CMS 签名 com.agate.app-Signed.apk.sig（SHA256 b2f7b3ab…cec3a，CN=RLRS-Studio）、RLRS-Studio.cer、Agate-v0.7-SHA256.txt；分离签名与校验文件补充上传到 CNB 与 GitHub Release（两边各 5 个资产，哈希一致）。
- /agate/ 改为已发布下载页：hero 徽标「Android · 已发布」、主按钮下载 v0.7、接入 product-page.js 并新增 RLRS-update/agate.json（5 个资产，CNB 主下载 + GitHub 镜像）；新增下载 / 校验 / 三步安装区（静态兜底 + JS 渲染），风险、限制、环境表同步（x86_64 缺 libgit2、覆盖安装需同签名、暂无自动更新）。
- 首页 Agate 卡片 pill-ok「已发布 · 0.7」，四语 home.agate.tag 修正（此前 en/zh-TW 语言错位）与 ad.s 跑马灯「Agate 移动端 0.7 已发布」；ai-assistant 状态与「下载」条目同步；全部页面资源版本号 ?v=20261220b→?v=20261220c；pages-i18n 重新生成（337 键）。

## 2026-12-20 Geode 早期开发产品页
- 新增 `/geode/`（Geode 晶洞 · 开发者浏览器，标记「Windows · 早期开发」v0.2.0）：hero 状态面板（复用 .term）、4 项事实、6 张功能卡、架构与引擎适配（BrowserEngine trait / WebView2 / WKWebView / WebKitGTK / CEF OSR 骨架 + 子 webview 权限隔离）、已实现 / 尚未实现双栏进度、已知限制、风险与免责、运行环境与依赖表、内部开发与构建命令、反馈。页面无下载入口，无 product-page.js / feed。
- 图标取 Geode 真实应用图标 `geode/icon.png`（256×256，源 `geode/Geode-dev-browser/src-tauri/icons/128x128@2x.png`）；不伪造截图。
- 首页 Geode 卡片改为 `<a href="/geode/">`，pill-beta「早期开发」，四语 home.geode.t/tag/d 同步（en 标签原为错位的「核心開發」已修正为 Early development；zh-TW 原为 Core development）；四语 ad.s 跑马灯「Geode 开发者浏览器 0.2.0 早期开发」；页脚新增 foot.p9（Geode 浏览器/Geode Browser/Geode 瀏覽器/Geode 之瀏）与 layout.js 链接；hub.geode.tag 同步。
- ai-assistant.js：geode 条目改为真实已实现/未实现与「状态：早期开发。产品页：/geode/」，下载汇总加入 Geode 暂未开放下载。
- `gen_pages_i18n.py` 新增 83 项 geode.* 与 pg.cn.geode（晶洞），pages-i18n.js 重生成（421 键）；sitemap.xml 增加 /geode/（priority 0.7）；product.css 补 `.notice-warn ul+p` 间距；全部页面资源版本号 ?v=20261220c→?v=20261220d。
