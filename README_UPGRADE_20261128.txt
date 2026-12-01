====================================================================
晨諾創意 Sincerity Design 官網 2026-11-28 正式升級上線包
====================================================================

Barbara 您好！這包資料夾內的檔案已經全部整理好，且檔名與路徑 100%
對應您原本的 GitHub 倉庫（barbara1266-oss/sincerity-design），
解壓縮後直接覆蓋上傳一次即可完成全站升級。

--------------------------------------------------------------------
一、本次改了哪些檔案（全部已收錄在此壓縮包內）
--------------------------------------------------------------------
1. 首頁與核心程式
   - index.html（全新 Portrixe 深克萊因藍封面 × 純白大字溝通首頁、官方去背 LOGO、
     100% 保留原後台 10 組照片位、比稿 B 文案、6 篇 SEO 實戰專欄、6 題 FAQ、JSON-LD）
   - js/site-loader.js（升級 v13：真圖片懶載入、Service Worker 註冊、
     服務頁無圖自動借用案例照、風格 C 互動動畫、保留海報彈窗與防右鍵）
   - sw.js、manifest.webmanifest、icon.svg（新增 Service Worker 資產緩衝快取）
   - sitemap.xml、robots.txt、CNAME（補齊網站地圖並排除 4 個無照案例頁）

2. 服務頁、夥伴頁與後台
   - services/chain-management.html（整頁升級為「門店流程系統・蕉來旺 JiaoLaiWang」）
   - services/partners.html（新增：延伸夥伴 4 頁併成 1 頁）
   - services/extend-influencer.html / extend-construction.html /
     extend-efficiency.html / extend-online.html（設定自動導向至 partners.html，不留死連結）
   - services/popup-store.html、store-renovation.html、posm.html、branding.html、booth.html
     （換上官方 LOGO、全站改 Gmail、統一「十多年」、導覽列補「作品案例」與「蕉來旺系統」、隱藏 4 個無照案例連結）
   - cases/curry-store-refresh.html、long-tan-ji-booth.html、kose-posm-display.html、
     brand-extension-props.html（統一「先診斷 → 解法 → 成果」敘事、照片零遮字、龍探吉改「展攤設計」）
   - process.html、quote.html（全站改 Gmail、官方 LOGO、統一「十多年」）
   - content/site-data.json（同步最新文案與龍探吉類別）
   - admin/index.html（浮水印改為英文 sinceritydesign 10pt / 15% 全白 / 3cm 間距；
     新增「安全一鍵清理 15 個殘留舊程式檔」按鈕，100% 保護 40 張乾淨原圖不誤刪）

3. 品牌官方 LOGO 與重壓浮水印照片
   - images/logo_dark_transparent.png、logo_light_transparent.png、logo_dark_hero.png
   - images/uploads/*.webp（共重壓 40 張乾淨原圖為英文柔淡浮水印 WebP，
     低解析度跳過：0 張；另有 4 張無原圖檔案保留原樣未動：
     svc_booth_banner_2.webp, svc_chain_banner_0.webp, svc_chain_banner_1.webp, svc_chain_banner_2.webp）

--------------------------------------------------------------------
二、哪些檔案「沒動」（安全保留在您原本的 GitHub，不會被刪除）
--------------------------------------------------------------------
- 40 張乾淨原圖：全部安全保留，完全沒動。
- 4 個尚無照片的案例頁 HTML（rec-coffee-sogo-popup.html、jin-de-lao-die-booth.html、
  zilu-tea-store-refresh.html、youshi-clinic-wayfinding.html）：原檔保留不刪，
  全站連結與 sitemap 已先暫時隱藏；日後您補傳照片即可隨時恢復顯示。
- 15 個歷史殘留舊程式／舊 JSON 檔：本壓縮包不會覆蓋它們；上線後您可隨時登入
  https://sinceritydesign.com/admin/index.html 點選「清理 15 個殘留舊檔」安全清掉。

--------------------------------------------------------------------
三、Cloudflare CDN 三步驟加速設定（讓台灣訪客秒開）
--------------------------------------------------------------------
1. DNS 設定：在 Cloudflare 後台 DNS 紀錄中，將 sinceritydesign.com 與 www
   的雲朵圖示切換為「橘色（Proxied／已代理）」。
2. SSL/TLS 設定：左側選單進入 SSL/TLS → 概觀，選擇「完整（嚴格）／Full (Strict)」。
3. 快取加速：左側選單進入 Caching（快取）→ Configuration（組態），開啟
   「Always Online」與 Browser Cache TTL 設為 1 個月（圖片由 /sw.js 與 CDN 雙重加速）。
