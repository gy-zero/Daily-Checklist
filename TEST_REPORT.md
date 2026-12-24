# v0.7 RC regression report
- America/Los_Angeles: 15/15 Node tests passed.
- Asia/Taipei: 15/15 Node tests passed.
- All JS modules and service worker: node --check passed.
- Existing app.js, dates.js, tasks.js, storage.js, undo.js, i18n.js and pwa.js unchanged from v0.6.
- Service worker mock tests cover installation, offline shell, explicit activation and isolated cache cleanup; not actual browser update.
- Browser check attempted: Chromium navigation failed with ERR_BLOCKED_BY_ADMINISTRATOR at localhost:8765. No browser interaction assertions ran.
- Pending: mobile typography, long text wrapping, desktop visual comparison, actual offline and v0.6→v0.7 update with data retention. User reported v0.6 checks OK; not independently verified here.
