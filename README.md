# Daily Checklist v0.5 Beta
Stage 2–4 implementation, based on Stage 1. No PWA or offline cache yet.
Serve with `python -m http.server 8000` and open localhost:8000. Run `npm test` with Node 22.
GitHub Pages: upload contents of this folder to existing repository root, preserving js/ and tests/. Commit to main. No new repository or Pages settings required.
Testing: core and beta unit tests in Seattle and Taipei time zones; browser interaction and mobile tests pending. Use sample data only until verified. LocalStorage is not encrypted; backup before updates. Undo is session-only. Cleanup or external tab updates clear Undo conservatively. Touch sorting uses up/down menu. 
