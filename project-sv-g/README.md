# Ignite Vision — Corporate Website

Ignite Vision 品牌官网（静态多页应用 / Static MPA），按 `frontend-architecture` 规范重构，保持原有视觉与交互行为完全等价，并为后续风格换新提供清晰的目录与配置基础。

## 目录结构

```text
project-sv-g/
├── assets/
│   ├── css/
│   │   ├── common/          # 全站基础样式（base.css, language.css, scroll-reveal.css）
│   │   └── pages/           # 单页独立样式（about, platform, solutions, contact, legal, home-interactions）
│   ├── js/
│   │   ├── common/          # 公共能力（language, scroll-reveal, brand-marquee, copy-proofread）
│   │   ├── backgrounds/     # 各页 Hero 动态背景引擎
│   │   └── pages/           # 页面交互脚本
│   ├── fonts/               # 自托管字体
│   ├── icons/               # 去重后的 SVG（brand/, ui/, decorative/）
│   └── images/              # 去重并清理孤儿文件后的位图资源（按页面分域）
├── locales/                 # 多语言词条（zh-cn, zh-hk, zh-tw, id, contact, legal-zh, legal-id）
├── scripts/                 # 自动化脚本（SEO 生成与全站验收校验）
├── index.html               # 规范首页入口（附带 home.html 兼容跳转）
├── about.html               # 公司介绍
├── platform.html            # AI 平台（ChineseAN & Starry）
├── solutions.html           # 行业解决方案
├── contact.html             # 区域办公室与商务联系
├── privacy.html             # 隐私政策
├── terms.html               # 服务条款
├── site.config.json         # 站点单一事实源（域名、语言、页面清单、爬虫策略）
├── robots.txt               # 搜索引擎与 AI 爬虫策略
├── sitemap.xml              # 含 hreflang 的多语言站点地图
├── llms.txt                 # GEO 站点摘要入口（llmstxt.org 规范）
├── package.json
└── .gitignore
```

## 常用命令

```bash
# 本地预览（http://localhost:4173）
npm run dev

# 根据 site.config.json 重新生成 robots.txt 与 sitemap.xml
npm run seo:generate

# 运行全站验收检查（链接/资源完整性、SEO/GEO 门禁、JSON-LD 合法性）
npm run verify
```
