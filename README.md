# Daily Checklist v0.5.1 Beta
Stage 2–4 implementation, based on Stage 1. No PWA or offline cache yet.
Serve with `python -m http.server 8000` and open localhost:8000. Run `npm test` with Node 22.
GitHub Pages: upload contents of this folder to existing repository root, preserving js/ and tests/. Commit to main. No new repository or Pages settings required.
Testing: core and beta unit tests in Seattle and Taipei time zones; browser interaction and mobile tests pending. Use sample data only until verified. LocalStorage is not encrypted; backup before updates. Undo is session-only. Cleanup or external tab updates clear Undo conservatively. Touch sorting uses up/down menu. 

## v0.5.1 Beta
三點選單外部關閉及互斥、握把拖曳（鍵盤上下鍵）、Redo、各日期新增。保留原 LocalStorage key/schema。更新 GitHub 前建議匯出備份。上傳本資料夾內容至原 main 根目錄，Commit 後 Ctrl+F5。
測試：兩時區各 13 項 Node 單元測試通過；Chromium 瀏覽器測試因 ERR_BLOCKED_BY_ADMINISTRATOR 未執行成功。手機實測待驗收。browser_check.py 需 Playwright、Chromium 及 localhost:8765 HTTP server。
