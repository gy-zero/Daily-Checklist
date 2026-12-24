# Daily Checklist v0.7 RC
Stage 6：手機字級改善；保留 v0.6 PWA、整列拖曳及資料格式。

## 部署
先匯出 JSON 備份。將本資料夾內容（含 js、icons、sw.js、manifest）上傳既有 GitHub Pages repository 根目錄。等待發布。若出現新版提示，先儲存草稿，再確認更新及重新載入。確認頁尾 v0.7 RC。勿清除網站資料。

## 使用與測試
本機以 `python -m http.server 8765` 啟動。Node 執行 `npm test`；瀏覽器測試 `python tests/browser_check.py`（需 Playwright 與 Chromium）。手機長按約 300ms 拖曳，滑鼠直接拖曳，鍵盤聚焦列後上下鍵。首次線上快取完成後可離線使用。Undo/Redo 僅當次頁面有效。資料保存在本機，裝置間不會同步。

測試結果及限制見 TEST_REPORT.md。規格見 SPEC.md。
