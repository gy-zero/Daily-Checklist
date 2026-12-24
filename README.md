# Daily Checklist v0.6 Beta
Stage 2–4 implementation, based on Stage 1. No PWA or offline cache yet.
Serve with `python -m http.server 8000` and open localhost:8000. Run `npm test` with Node 22.
GitHub Pages: upload contents of this folder to existing repository root, preserving js/ and tests/. Commit to main. No new repository or Pages settings required.
Testing: core and beta unit tests in Seattle and Taipei time zones; browser interaction and mobile tests pending. Use sample data only until verified. LocalStorage is not encrypted; backup before updates. Undo is session-only. Cleanup or external tab updates clear Undo conservatively. Touch sorting uses up/down menu. 

## v0.6 Beta
三點選單外部關閉及互斥、握把拖曳（鍵盤上下鍵）、Redo、各日期新增。保留原 LocalStorage key/schema。更新 GitHub 前建議匯出備份。上傳本資料夾內容至原 main 根目錄，Commit 後 Ctrl+F5。
測試：兩時區各 13 項 Node 單元測試通過；Chromium 瀏覽器測試因 ERR_BLOCKED_BY_ADMINISTRATOR 未執行成功。手機實測待驗收。browser_check.py 需 Playwright、Chromium 及 localhost:8765 HTTP server。

## v0.6 Beta / Stage 5
上傳全部檔案至既有 GitHub Pages 根目錄，包含 sw.js、manifest.webmanifest、icons、js/pwa.js。先匯出備份。首次線上開啟並等待快取，之後測試斷網重開。安裝依瀏覽器選單（iOS Safari 分享→加入主畫面）。新版等待確認啟用，另按重新載入新版；先儲存草稿。滑鼠整列拖曳，手機長按約 300ms 後拖曳；快速滑動應捲動頁面。鍵盤聚焦列後上下鍵排序。

測試：npm test；兩時區各 15 項（含 Service Worker 模擬，非真實瀏覽器離線測試）。Playwright 導航遭 ERR_BLOCKED_BY_ADMINISTRATOR，實機拖曳、安裝、離線及更新仍待驗收。
