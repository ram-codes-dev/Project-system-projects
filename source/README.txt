ZPS_CUSTOM - Project System Cockpit (HTML portal)
=================================================
Open index.html in a browser (Chrome / Edge). Everything runs offline; no server needed.

index.html     Cockpit page, same groups, tiles, colours and tooltips as module pool ZPS_TCODE.
viewer.html    App shell: sidebar with all 13 apps; the selected app opens in the main frame.
pages/         New pages written from the ABAP programs (selection screen, rules, file checkers):
               ZPS_FULL_PROJECT, ZPS_PROJECT_WBS, ZPS_BUDGET, ZPS_NETWORK_CONF, ZPS_PARTNER_ROLE
reports/       The HTML outputs of the dashboard reports, unchanged (renamed to their t-code).
               To refresh a report, save the new output from SAP over the file of the same name
               and update its snapshot date in assets/portal.js (field "snap").
assets/        portal.css, portal.js (app registry), page.js (shared page helpers)
img/           SAP GUI screenshots used on the pages.

Note: ZPS_PROJECT_WBS.ABAP and ZPS_CN42N.ABAP were empty in the source package.

All data in this package is example dummy data only.
