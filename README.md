# MinderCare radar: participant website

Updated 9 December 2026.

Static website with the participant information for the MinderCare radar, in the MinderCare style, hosted with Firebase Hosting (project `mindercare-radar`). This repository holds the source.

| Page | Address | File |
|---|---|---|
| One-page summary (the QR sticker on the device points here) | https://mindercare-radar.web.app/ | `index.html` |
| Full user guide (the QR code on the printed summary points here) | https://mindercare-radar.web.app/guide/ | `guide/index.html` |

## QR codes
- `qr/qr_summary_for_device_sticker.svg` / `.png`: device sticker, opens the one-page summary.
- `qr/qr_full_guide.svg` / `.png`: printed one-page summary, opens the full user guide.

The two addresses above must not change, or printed QR codes stop working.

## How it works
- `index.html`: the one-page summary. On a phone it shows a "Read the full guide" button. Printed, it fits one A4 page and shows the QR code for the full guide instead.
- `guide/index.html`: the full user guide as a web page: sections, the button and light, simple tips, and the questions as tap-to-open answers. Text and pictures come from the printed User Guide.
- Pages carry `noindex`, so search engines do not list them; people reach them through the QR codes.

## Updating
Edit the guide sources, rebuild the pages, replace the files here, commit and push, then run `firebase deploy --only hosting` in this folder.
