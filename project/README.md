# Home 页面设计验证

入口：`home.html`，可直接在浏览器打开；样式与交互分别在 `home.css`、`home.js`，全部视觉素材在 `assets/`。

设计基准：2026-09-29 用户提供的 Figma 节点 [229:3410](https://www.figma.com/design/3LxHVg4zYQBwWUUjWg1lbN/Ignite-Vision-Site?node-id=229-3410)。实现该节点整页，保留已确认的深色粒子首屏动效。

桌面遵循设计稿区块顺序、配色、文案与素材；手机适配使用单列卡片、两列首屏数字、品牌墙纵向排列和折叠菜单。支持系统减少动态效果设置，首屏离开视口时暂停动画。

已检查 1920、1440、1024、768、390、320px 宽度：无横向溢出、图片加载失败或 JavaScript 错误。已验证手机菜单、Escape 关闭、独立粒子运动与减少动态效果。

Book a Demo / Request a Demo 暂时定位到联系区块；Contact Us 的正式网址或电邮待提供，当前为展示按钮。其他尚无目标页面的导航项为静态文字。此版本是设计验证页面，未接入表单或后端，未发布。

原 `requirement/01-home.html`、独立背景 Demo 及 Figma 文件未修改。

## 首页版本状态

- **首页**：`home.html`（已确认采用原 Dark 方案，保留呼吸节奏＋横贯星河，交互统一由 `home-interactions.css` / `home-interactions.js` 提供）。
- **历史封存**：原 Light 版本（`home-light.html` / `home-light.css` / `home-light.js`）及版本评审导航（`review-nav.css` / `review-nav.js`）已封存至 `.design-backups/home-light-archive/`，不再在 `project/` 中使用。
- `index.html` 直接重定向至 `home.html`。当前仍是本地预览，尚未部署；远程分享需将整个 project 目录发布到静态托管地址。

## About

入口 `about.html`，依据 Figma `370:7984`（2026-09-30），使用 `about.css` / `about.js` 和 `assets/about/`；共用首页基础样式及固定导航规范。Home 的 About 链接已接入。已检查六档桌面/手机宽度及素材加载。

待内容确认：团队姓名仍为 Figma 的 Name Name；历程首项 2017 在 2010 之前，按设计稿保留。


## Platform

入口 `platform.html`，依据 Figma `370:8519`；使用 `platform.css`、`platform.js`、`assets/platform/`，复用固定导航、页脚及全站滚动渐现。
Hero 接入完整共享背景引擎的 `platform-hub-dark-v2`（version 2），按本次交接保留待视觉确认状态；pagehide 销毁，pageshow 重建。
已检查 1920、1440、1024、768、390、320px、图片加载、手机菜单、减少动态效果及动画清理。
设计稿待确认文案：Hero 的 Verocity、部分英文连字、重复的 Audience Match 标签；当前保留设计稿原文。本页为未发布的设计验证页面。

- Platform 独立保存本次来源完整引擎为 `project/platform-backgrounds.js`（包含来源最新库），不改变 About 已接入的引擎文件。


## Solutions

入口 `solutions.html`，依据 Figma `384:9568`；页面样式与交互为 `solutions.css` / `solutions.js`，原稿素材位于 `assets/solutions/`。四类方案、Key Benefits 和合作计费卡片均支持手机单列，沿用固定导航、页脚和内容渐现。
Hero 使用 `solutions-adaptive-dark-v2`（version 2，待视觉确认），完整原始引擎单独提取为 `solutions-backgrounds.js`，未引入预览界面；照片按稿保留。pagehide 销毁，pageshow 重建。
验证六档宽度、素材、手机菜单、动效、减少动态效果、Canvas 回退与清理。询价链接暂到 home.html#contact。
待确认原稿文案包括 Verocity、PRICNG MODELS、ot APAC markets 和英文连字，未自行更改。当前为未发布的设计验证页面。


## 2026-10-09 内容更新

Home、About、Solutions 已同步当日指定 Figma 稿：精简 Home 平台区块与 About 团队区，更新统计、故事、历程、方案文案，移除 Solutions 计费区。About 首项成立年份经用户确认使用 2007。三页页脚新增 Investors；Hero 和内容交互保留。最新 SVG 位于 assets/revision-20261009/，不覆盖其他页面。

Platform 于 2026-10-09 按 Figma 370:8519 最新稿同步：ChineseAN / Starry 布局、内容和能力卡已更新；保留原有背景及滚动动效。已检查 320–1920px 六种宽度的溢出、素材加载及脚本错误。
