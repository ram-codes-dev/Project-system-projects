# Project System Cockpit (ZPS_CUSTOM)

An offline HTML portal for SAP PS (Project System) custom transactions: one cockpit page with
13 apps for project creation, budgeting, activity confirmation, PR authorization and
graphical progress / line-item reports.

> **All data in this repository is dummy example data.** Project IDs, vendors, employees,
> users, companies, plants and amounts are made up and do not refer to any real organization.

## How to open

Double-click **`index.html`** (or tap it on a phone). It opens in any browser and works
offline. Nothing needs to be installed.

Everything (pages, reports, styles, scripts, screenshots) is inside this one file.

## Folder layout

```
index.html        Open this. Complete portal in one file (works on mobile and laptop)
source/           The separate files the portal is made from, for viewing and editing
  index.html      Cockpit page (multi-file version, best opened on a laptop)
  viewer.html     App shell with sidebar
  pages/          Portal pages for the ABAP programs
  reports/        HTML outputs of the dashboard reports
  assets/         portal.css, portal.js (app registry), page.js
  img/            SAP GUI screenshots (sandbox system)
```

Changes made in `source/` do not appear in the root `index.html` by themselves; the root
file has to be regenerated from `source/` after an edit.

## Apps

| Group | Apps |
|---|---|
| Project Creation | `ZPS_FULL_PROJECT`, `ZPS_PROJECT_WBS` |
| Business Process | `ZPS_BUDGET`, `ZPS_NETWORK_CONF`, `ZPS_PARTNER_ROLE` |
| Progress Analysis | `ZPS_PHY_DASH`, `ZPS_FIN_DASH` |
| Graphical HTML Reports | `ZPS_CJI8_DASH`, `ZPS_CJI3_DASH`, `ZPS_CJI5_DASH`, `ZPS_558`, `ZPS_560`, `ZPS_CN42N` |

## Notes

- SAP and other SAP product names are trademarks of SAP SE. This project is not affiliated
  with SAP.
