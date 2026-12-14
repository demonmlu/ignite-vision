# 官网风格更新 · 2026-12-14

在浏览器打开 [home.html](home.html) 即可预览，无需安装或构建。默认语言是英语。入口 [index.html](index.html) 保留语言参数和锚点。尚未部署。见[设计理念](设计理念.md)。

- `shared/site.css` 管理字体、导航、页脚、共用首屏与动效降级。各页布局在 `pages/<页面>/<页面>.css`，法律页共用 `pages/legal/legal.css`。
- `shared/orbit.js` 负责首页、平台和联系页的 Canvas 图形。首页肖像用同一张图定位。关于和解决方案页的首屏采用 CSS 遮罩及滚动视差。
- `shared/scroll-reveal.js` 按阅读位置切换行业图片、价值主张、时间线和流程状态。正文默认可见。页面不接管滚轮、触屏或键盘滚动。
- `pages/home/home.js` 插入价值主张图标，并把行业图片放到移动版各段前方。`pages/home/brand-marquee.js` 处理品牌墙的自动移动和拖动。
- 先前的背景引擎、首页交互脚本、平台对比脚本和旧渐显样式均保留为历史文件，本版 HTML 不再引用。语言词典与翻译代码保持原样。

## 首页肖像

首页现使用[自然色肖像](assets/home/creators-color.webp)，行业和城市照片保留自然色，联系页按地点单列展示。原黑白肖像和网格版可通过[本地对照页](review/index.html)查看。主站可独立于 review 目录运行。详见[素材记录](review/素材记录.md)。

使用内置 ImageGen 生成一张四格示意肖像，转为 WebP 后保存至 [assets/home/creators.webp](assets/home/creators.webp)。生成提示词如下。

> A single square black and white photographic contact sheet for an editorial art-direction project, a PERFECT 2 by 2 GRID of exactly FOUR equally sized distinct square creator portraits. Edge-to-edge with NO gaps, ZERO borders, zero frames, absolutely NO text, letters, numbers, graphic elements, logos or watermarks. All 4 portraits are incredibly stylish, candid, alive with movement, authentic film photography, crisp contrast, subtle film grain and beautiful sunlight. Realistic human adults aged 25-30, four different faces, charismatic fashion/music/travel creators. Keep each person's face fully inside and centered within their own quadrant, each head with enough room on all sides for cropping. Top LEFT: a smiling beautiful young East Asian woman fashion creator with long flowing black hair blown by wind, in a black leather jacket looking back over her shoulder towards camera, behind her bright silver grey sky, a candid shot, joyful, bold laugh. Top RIGHT: a cool Black male street style influencer with short textured hair and slim black sunglasses in a white T-shirt looking to the left, in front of grey concrete city architecture, dramatic shadows, head and shoulders. Bottom LEFT: a handsome young East Asian man with wavy hair, dark streetwear, holding a small silver retro camera to one eye photographing the viewer, outdoors blurred grey backdrop. Bottom RIGHT: a cool young woman with freckles and messy tied-up hair, large over-ear headphones, dark sports tank top, in profile facing left, eyes closed listening to music, bright sky behind her. Shot like a premium lifestyle campaign, totally monochrome. Exact 2x2 equal tiles.

---

以下是本次更新前的重构及设计记录。涉及旧版样式、交互和验证的说明仅供历史参考。

# 目录与文件归属

- 根目录的 HTML 对应站点入口。打开 `index.html` 会跳转到 `home.html`。
- `pages/<页面>/` 放页面专用样式与浏览器脚本。`pages/legal/` 供 Privacy 和 Terms 共用。
- `shared/site.css` 管理全站基础样式、导航、通用区块标题和页脚。首页专用布局在 `pages/home/home.css`。
- `shared/navigation.js` 统一处理七个内容页的移动菜单。页面脚本负责各自的交互与动效。
- `locales/` 放基础词典与 Contact、法律页等翻译补充。各页面在初始化语言选择前按原有顺序加载它们。
- `assets/` 放页面引用的图片、图标和字体。

## 本次重构验证

复查了副本中的 376 处本地引用和页内锚点，`assets/` 下的 132 个文件与原版逐字节一致。法律页由 `locales/` 提供译文，已移除旧的 `legal.js`。Contact 页已移除未使用的渐显样式和 Figma 页面采集脚本。

Chrome 对照覆盖七个内容页、五种语言和七档宽度（320、390、768、901、1024、1101、1440 px），共 245 组。正文、标题及抽查元素的尺寸、位置和样式与原版一致。另测了首页跳转、语言参数与锚点、移动菜单、直接打开本地首页，以及五个动效页的启动。布局对照启用减少动态效果，动效启动单独测试。浏览器测试屏蔽了外部请求。

这是评审预览副本，发布目标仍待确认。正式域名、部署输出和搜索平台收录留待发布验证。

# 历史设计验证记录

以下记录反映各次设计交付时的状态。当前目录、依赖与验证范围以上文为准。

## Home

入口是 `home.html`，可直接在浏览器打开。发布时以本目录为静态站点根目录。

设计基准：2026-09-29 用户提供的 Figma 节点 [229:3410](https://www.figma.com/design/3LxHVg4zYQBwWUUjWg1lbN/Ignite-Vision-Site?node-id=229-3410)。实现该节点整页，保留已确认的深色粒子首屏动效。

桌面遵循设计稿区块顺序、配色、文案与素材；手机适配使用单列卡片、两列首屏数字、品牌墙纵向排列和折叠菜单。支持系统减少动态效果设置，首屏离开视口时暂停动画。

已检查 1920、1440、1024、768、390、320px 宽度：无横向溢出、图片加载失败或 JavaScript 错误。已验证手机菜单、Escape 关闭、独立粒子运动与减少动态效果。

Book a Demo / Request a Demo 暂时定位到联系区块；Contact Us 的正式网址或电邮待提供，当前为展示按钮。其他尚无目标页面的导航项为静态文字。此版本是设计验证页面，未接入表单或后端，未发布。

原 `requirement/01-home.html`、独立背景 Demo 及 Figma 文件未修改。

## 首页版本状态

- **首页**：`home.html`（已确认采用原 Dark 方案，保留呼吸节奏＋横贯星河，交互统一由 `pages/home/home-interactions.css` / `pages/home/home-interactions.js` 提供）。
- **历史封存**：原 Light 版本（`home-light.html` / `home-light.css` / `home-light.js`）及版本评审导航（`review-nav.css` / `review-nav.js`）已封存至 `.design-backups/home-light-archive/`，不再在 `project/` 中使用。
- `index.html` 直接重定向至 `home.html`。当前仍是本地预览，尚未部署；远程分享需将整个站点目录发布到静态托管地址。

## About

入口 `about.html`，依据 Figma `370:7984`（2026-09-30），使用 `pages/about/about.css` / `pages/about/about.js` 和 `assets/about/`；共用首页基础样式及固定导航规范。Home 的 About 链接已接入。已检查六档桌面/手机宽度及素材加载。

待内容确认：团队姓名仍为 Figma 的 Name Name；历程首项 2017 在 2010 之前，按设计稿保留。


## Platform

入口 `platform.html`，依据 Figma `370:8519`；使用 `pages/platform/platform.css`、`pages/platform/platform.js`、`assets/platform/`，复用固定导航、页脚及全站滚动渐现。
Hero 接入完整共享背景引擎的 `platform-hub-dark-v2`（version 2），按本次交接保留待视觉确认状态；pagehide 销毁，pageshow 重建。
已检查 1920、1440、1024、768、390、320px、图片加载、手机菜单、减少动态效果及动画清理。
设计稿待确认文案：Hero 的 Verocity、部分英文连字、重复的 Audience Match 标签；当前保留设计稿原文。本页为未发布的设计验证页面。

- Platform 独立保存本次来源完整引擎为 `pages/platform/platform-backgrounds.js`（包含来源最新库），不改变 About 已接入的引擎文件。


## Solutions

入口 `solutions.html`，依据 Figma `384:9568`；页面样式与交互为 `pages/solutions/solutions.css` / `pages/solutions/solutions.js`，原稿素材位于 `assets/solutions/`。四类方案、Key Benefits 和合作计费卡片均支持手机单列，沿用固定导航、页脚和内容渐现。
Hero 使用 `solutions-adaptive-dark-v2`（version 2，待视觉确认），完整原始引擎单独提取为 `pages/solutions/solutions-backgrounds.js`，未引入预览界面；照片按稿保留。pagehide 销毁，pageshow 重建。
验证六档宽度、素材、手机菜单、动效、减少动态效果、Canvas 回退与清理。询价链接暂到 home.html#contact。
待确认原稿文案包括 Verocity、PRICNG MODELS、ot APAC markets 和英文连字，未自行更改。当前为未发布的设计验证页面。


## 2026-10-09 内容更新

Home、About、Solutions 已同步当日指定 Figma 稿：精简 Home 平台区块与 About 团队区，更新统计、故事、历程、方案文案，移除 Solutions 计费区。About 首项成立年份经用户确认使用 2007。三页页脚新增 Investors；Hero 和内容交互保留。最新 SVG 位于 assets/revision-20261009/，不覆盖其他页面。

Platform 于 2026-10-09 按 Figma 370:8519 最新稿同步：ChineseAN / Starry 布局、内容和能力卡已更新；保留原有背景及滚动动效。已检查 320–1920px 六种宽度的溢出、素材加载及脚本错误。
