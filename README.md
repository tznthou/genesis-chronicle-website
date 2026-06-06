# Genesis Chronicle 創世紀元 — 產品網站

[![HTML5](https://img.shields.io/badge/HTML5-E34F26.svg)](https://developer.mozilla.org/docs/Web/HTML) [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4.0-38bdf8.svg)](https://tailwindcss.com/) [![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript-f7df1e.svg)](https://developer.mozilla.org/docs/Web/JavaScript)

[English](README_EN.md)

Genesis Chronicle 桌面應用程式的行銷網站。暖色調人文設計，用溫暖書房的視覺語言取代冷調科技感。

![Preview](assets/images/new-hero.webp)

## 這個網站在做什麼

Genesis Chronicle 是一套 AI 輔助的中文輕小說創作工具，這裡是它的產品頁——讓潛在使用者在三十秒內理解「這東西能幫我什麼」，然後下載。

網站本身是純靜態 HTML，沒有框架、沒有建置步驟，開瀏覽器就能跑。設計上刻意避開科技產品常見的冷藍色系，改用金色、陶土橘、木質棕構成的暖色系統，營造深夜書房的氛圍——畢竟這是給創作者用的工具，不是給工程師看的 dashboard。

## 網站結構

| 區塊 | 說明 |
|------|------|
| Hero | 首屏大圖 + 一句話定位 |
| 設計展示 | v2.0.0 人文色彩系統改版前後對比 |
| 創作痛點 | 三個場景描述目標用戶的困境 |
| 模板展示 | 四大類型預設模板（奇幻、校園、異世界、科幻） |
| 功能特色 | AI 續寫、角色分析、視覺生成、PDF/EPUB 匯出 |
| 用戶故事 | 使用情境卡片 |
| 關於 | 設計理念與團隊說明 |
| 下載 | macOS / Windows / Linux 下載按鈕 |
| 使用指南 | `docs.html` — 從安裝到上手的完整教學 |

## 技術棧

| 技術 | 用途 |
|------|------|
| HTML5 | 頁面結構 |
| Tailwind CSS 4.0 | 樣式系統（CDN 引入，自訂暖色 token） |
| Vanilla JavaScript | 動畫、互動、GitHub Release API 串接 |
| Google Fonts | 思源宋體、思源黑體、Inter、Crimson Text |
| Google Analytics | 流量追蹤 |

## 本地開發

靜態站，隨便挑一個 HTTP server 就行：

```bash
# Python
python3 -m http.server 8000

# Node.js
npx serve .

# 或直接用 VS Code Live Server 擴充套件
```

開 `http://localhost:8000` 即可。

## 專案結構

```
.
├── index.html          # 主頁（行銷 landing page）
├── docs.html           # 使用指南頁
├── css/
│   └── styles.css      # 自訂樣式（色彩系統、字體、動畫）
├── js/
│   ├── main.js         # 互動邏輯、GitHub API 串接
│   └── animations.js   # 捲動動畫、視差效果
├── assets/
│   └── images/         # 產品截圖與插圖（webp）
├── robots.txt          # 搜尋引擎爬蟲規則
├── sitemap.xml         # Sitemap
├── favicon.ico
├── PRD.md              # 產品需求文件
└── design.md           # 設計規格
```

## 色彩系統

```
主色調
  warm-gold     #d4a574   溫暖金色，CTA 與重點
  clay-orange   #c17d5a   陶土橘，次要強調
  wood-brown    #8b7355   木質棕，裝飾元素

背景
  bg-dark       #1a1612   暖棕黑，主背景
  bg-light      #2a2420   暖灰，卡片與浮層

文字
  text-primary  #e8e3da   米白，主要文字
  text-secondary #b8afa4  灰米，次要文字
```

## 相關專案

| 專案 | 說明 |
|------|------|
| [Otherworldly-Creation](https://github.com/tznthou/Otherworldly-Creation) | Genesis Chronicle 桌面應用程式（Tauri + React + Rust） |

## 授權

All Rights Reserved © 子超 (tznthou)

## 作者

**子超** — [GitHub](https://github.com/tznthou) · tznthou@gmail.com
