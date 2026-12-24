# Daily Checklist v1.0 Release

每日三日待辦清單，繁中／English、深淺色、PWA 離線使用。不需帳號或後端；資料僅保存在目前瀏覽器本機，不跨裝置同步。

正式網站：https://gy-zero.github.io/Daily-Checklist/

## 使用
- 各日輸入欄新增；點文字完成或取消；三點選單編輯或刪除。
- 滑鼠整列拖曳；手機長按約 300ms 再拖曳；鍵盤聚焦事項列後按上下鍵排序。
- 過去未完成事項按回轉箭頭順延至今日，原日進度不變。歷史日期可查看其他日期。
- Undo／Redo 支援當次頁面最近 50 步；重新整理後歷史清空，事項保留。
- 設定可切換 7／14 天保留期限及 JSON 備份／還原；未完成事項不自動清理。還原覆蓋現有資料，請先備份。

## 安裝與離線
線上開啟網站並等待資源快取。Chrome／Edge 可使用網址列安裝入口或瀏覽器選單；Android 使用瀏覽器安裝或加入主畫面，iOS Safari 使用分享選單加入主畫面（入口依版本而異）。不需安裝也可使用。首次快取完成後才可離線重開。請勿清除網站資料；不同瀏覽器或裝置不保證共用資料。

## 更新與部署
1. 在原網站設定匯出 JSON 備份，勿將備份上傳 GitHub。
2. 解壓 ZIP，將內層資料夾的內容上傳既有 repository 根目錄，保留 js、icons、tests 等結構。
3. Commit 至 main；確認 Settings > Pages 仍為 main / (root)，等待 Actions 部署完成。
4. 開啟舊版網站，先儲存草稿；若出現新版提示，確認更新，再按重新載入新版。確認頁尾 v1.0 Release、資料及離線重開正常。若無提示，恢復網路並重新聚焦頁面或正常重新整理，勿清除網站資料。
5. GitHub Releases > Draft a new release，建立 tag v1.0.0，target 選已部署的 main commit，標題 v1.0 Release，附上正式 ZIP，取消 pre-release，Publish release。

## 開發與測試
在專案根目錄執行 `python -m http.server 8765`，開啟 http://localhost:8765/。Node.js 執行 `npm test`；瀏覽器測試 `python tests/browser_check.py`（需 Playwright 與 Chromium，腳本使用 /usr/bin/chromium）。測試請使用獨立瀏覽器資料。詳見 TEST_REPORT.md、SPEC.md、CHANGELOG.md。
