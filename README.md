# Genesis Chronicle 產品網站

你的故事，值得被好好述說。

## 專案簡介

這是 Genesis Chronicle 的產品宣傳網站，採用 HTML + Tailwind CSS 4.0 + Vanilla JavaScript 開發。

### 設計理念

- **人文優先**：AI 輔助人文，強調文字溫度
- **無 AI 感**：避免科技感，採用溫暖的文學視覺語言
- **暖色系統**：金色、陶土橘、木質棕的書房色調

## 技術棧

- HTML5
- Tailwind CSS 4.0（自訂暖色系統）
- Vanilla JavaScript（動畫與互動）
- Google Fonts（思源宋體、思源黑體、Inter、Crimson Text）

## 專案結構

```
genesis-chronicle-website/
├── index.html              # 主頁
├── css/
│   └── styles.css         # 自訂樣式
├── js/
│   ├── main.js           # 主要互動邏輯
│   └── animations.js     # 進階動畫效果
├── assets/
│   ├── images/           # 插圖和圖片
│   └── icons/            # SVG 圖標
└── README.md
```

## 本地開發

### 方法 1：使用 Python（推薦）

```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

然後開啟瀏覽器訪問：`http://localhost:8000`

### 方法 2：使用 VS Code Live Server

1. 安裝 "Live Server" 擴充套件
2. 右鍵點擊 `index.html`
3. 選擇 "Open with Live Server"

### 方法 3：使用 Node.js (http-server)

```bash
# 安裝
npm install -g http-server

# 執行
http-server -p 8000
```

## 色彩系統

```css
主色調：
- warm-gold: #d4a574    /* 溫暖金色 - CTA、重點 */
- clay-orange: #c17d5a  /* 陶土橘 - 次要強調 */
- wood-brown: #8b7355   /* 木質棕 - 裝飾 */

背景：
- bg-dark: #1a1612      /* 暖棕黑 - 主背景 */
- bg-light: #2a2420     /* 暖灰 - 卡片背景 */

文字：
- text-primary: #e8e3da   /* 米白 - 主要文字 */
- text-secondary: #b8afa4 /* 灰米 - 次要文字 */
```

## 字體系統

```css
中文：
- 標題：Noto Serif TC (思源宋體) - 傳達文學感
- 正文：Noto Sans TC (思源黑體) - 保持可讀性

英文：
- 標題：Crimson Text - 優雅襯線體
- 正文：Inter - 現代無襯線體
```

## 部署

### 部署到 Zeabur

1. 在專案根目錄建立 `zeabur.json`（如需自訂配置）
2. 推送到 GitHub
3. 在 Zeabur 控制台連接 GitHub 倉庫
4. 選擇靜態網站部署
5. 部署完成

### 部署到 Vercel

```bash
# 安裝 Vercel CLI
npm install -g vercel

# 部署
vercel
```

### 部署到 Netlify

```bash
# 安裝 Netlify CLI
npm install -g netlify-cli

# 部署
netlify deploy
```

## 開發進度

### Phase 1: 基礎建置 ✅
- [x] 專案結構建立
- [x] Tailwind 4.0 配置（暖色系統）
- [x] 字體載入設定
- [x] 導航元件
- [x] Hero Section
- [x] 基礎動畫系統

### Phase 2: 核心區塊（進行中）
- [ ] 痛點場景區塊
- [ ] 模板展示區塊
- [ ] 創作旅程區塊
- [ ] 用戶故事卡片
- [ ] 價值主張區塊
- [ ] 下載 CTA 區塊

### Phase 3: 視覺資產
- [ ] Hero Section 主插圖（書本、羽毛筆）
- [ ] 6 個功能區塊插圖
- [ ] 8-10 個 SVG 圖標
- [ ] 模板卡片視覺

### Phase 4: 優化
- [ ] 效能優化
- [ ] SEO 優化
- [ ] 響應式測試
- [ ] 跨瀏覽器測試

## 設計原則

1. **人文優先** - 技術是手段，創作是目的
2. **溫度傳達** - 暖色調 + 文學元素 + 對話式文案
3. **降低門檻** - 模板展示放顯著位置
4. **建立信任** - 真實案例 > 技術參數
5. **尊重創作者** - 強調「主導權在你」

## License

MIT License

## 聯繫方式

- GitHub: [your-repo]
- Email: [your-email]
