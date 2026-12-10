# Mudabbir · مدبّر

Public pages for the Mudabbir iPhone app.

- `privacy/` — the privacy policy (Arabic and English), served by GitHub Pages.
- `rules/` — the bank SMS rules (`SMSRules.json`) and shop list (`SMSMerchants.json`). The app checks these about once a day and uses a copy only if its `version` is higher than the one it has and it passes the app's own checks. To ship a fix: edit the file, raise its `version` by one, commit and push.
