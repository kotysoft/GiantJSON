# GiantJSON Viewer+

**A JSON viewer and analysis toolkit built for files that crash everything else**

View, search, filter, compare and edit multi-GB JSON. HAR analysis, API client, CSV and SQL export. Your files stay on your Android device.

[![Google Play](https://img.shields.io/badge/Google%20Play-Download-brightgreen?style=for-the-badge&logo=google-play)](https://play.google.com/store/apps/details?id=com.giantjsonviewer)
[![Website](https://img.shields.io/badge/Website-giantjson.com-blue?style=for-the-badge&logo=google-chrome&logoColor=white)](https://giantjson.com)
[![Docs](https://img.shields.io/badge/Docs-Documentation-orange?style=for-the-badge&logo=bookstack&logoColor=white)](https://giantjson.com/docs/)

`Multi-GB Files` · `No Ads` · `No Account` · `Offline`

---

## While Others Crash at 50 MB, This Opens Gigabytes

Made for the files other viewers refuse. Tested with files over **100 GB**.

- **Any size** — viewing is free at any size, up to 1 TB per file. A file can be larger than the phone's RAM.
- **Prepared once** — the first open takes longer. After that the file is ready at once.
- **Safe with your data** — the view modes never change a file. Edit Mode writes nothing until you press Save.
- **Private by design** — your files never leave the device. No cloud storage, no upload, no account.

## New in 2.0

- **A new design** on nearly every screen, with a dark, a light and an automatic theme
- **ZIP and GZIP archives** — open a JSON file inside an archive without extracting it first, and save changes back into it
- **Search in files** — one text or regex in many files in one run (PRO)
- **Appearance** — your own look for Browser, Edit and Structure Mode: text size, lines and badges are free; more looks, cards, fonts and colors with PRO
- **Compare Files** is free for files up to 10 MB each

## Supported Formats

| Format | Extensions | Details |
|--------|-----------|---------|
| **JSON** | `.json` `.jsonc` `.jsonld` `.geojson` `.topojson` | Standard, minified, and large-value JSON files |
| **NDJSON / JSONL** | `.ndjson` `.jsonl` `.ldjson` | Line-delimited datasets and event logs |
| **CBOR** | `.cbor` | Binary — converted to JSON on the device on first open |
| **MessagePack** | `.msgpack` `.mp` | Binary — converted to JSON on the device on first open |
| **HAR** | `.har` | HTTP Archive files from Chrome DevTools, Firefox, etc. |
| **Markdown** | `.md` `.markdown` `.mdown` | Full formatting, up to 50 MB |
| **Archives** | `.zip` `.gz` | The files above, inside a ZIP or GZIP archive |

Text must be **UTF-8**. JSON and NDJSON files can be up to **1 TB**, nested up to 255 levels. The app keeps an index of every opened file, which needs free space on the device. RAR, 7z, TAR and archives with a password are not opened. See [Known Limitations](https://giantjson.com/docs/known-limitations/).

Files also come in from the clipboard, a direct URL, the API Client, or drag-and-drop from your computer over WiFi.

## Four Modes

You choose a mode when you open a file, and switch later at the same place in the file.

### Browser Mode — Tree Viewer
Walk through deeply nested JSON like folders, one level at a time.
- **Long lists** — arrays with millions of items
- **Bookmarks** — save up to 100 places per file
- **Hidden Paths** — hide a field on every similar item
- **Jump To** — a JSONPath or an item number
- **Value Badges** — JWTs, dates, timestamps, colors, URLs, UUIDs and more
- **Encoded Data** — base64 images, PDFs, archives, audio and video are recognized, previewed and saved as files

### Text Mode — Raw Viewer
The file as numbered, highlighted lines, always with clean indentation.
- **Search and Count** — plain text, or regex with PRO
- **Folding** — collapse any block, or all of them
- **Selection** — copy lines, or save any number of them as a file
- **Keyword Highlighting** (PRO) — your own colors for the words you look for

### Structure Mode — Schema Viewer
A map of keys and types, without the values. Understand an unknown file quickly.
- **Interactive Map** — drag, zoom, tap a node for its path
- **Four Looks** — Default, and Glass, Records and Rails with PRO
- **Export** (PRO) — PNG, SVG, JSON Schema, TypeScript or Markdown

### Edit Mode (Beta) — JSON Editor
Change JSON and NDJSON files on the phone. Free up to 10 MB; larger files need PRO.
- **Edit** values, keys and types; add, copy, move, duplicate and delete items
- **Find & Replace, Bulk Edit, Sort, Rename Keys, Import**
- **Undo and History** — go back to any step
- **Save as / Convert** — another layout, JSON to NDJSON and back (PRO)

## Compare Files — Structural Diff

A structural diff of two JSON or NDJSON files, not a line diff. Formatting and key order never count as changes.

- **Key-Based List Matching** — list items are paired by an auto-detected key field (`id`, `sku`, `uuid`, …), so a reordered list is not a wall of noise. Override it globally or per list, or switch it off.
- **Move Detection** — records that only changed position are reported as moves, not as an add plus a delete.
- **Ignore Fields** — suppress `updated_at`, `trace_id` and friends by name or by path. The report states how many differences were hidden, so a filtered report never poses as a clean one.
- **Path Scoping** — point the whole comparison at one address such as `$.data.items` and ignore the envelope entirely.
- **Grouped Report** — opens on a summary with the number of changes of each kind and real values from both files, not a raw dump. Filter by added / removed / changed / moved, then export the report as Markdown or NDJSON.
- **Saved Reports** — keep a whole report as one file and open it later, even without the original files.

Free for files up to 10 MB each. For Linux there is a separate command-line tool: [gjxdiff](https://github.com/kotysoft/gjxdiff).

[Read the guide](https://giantjson.com/docs/compare-json-files-android/) · [NDJSON compare](https://giantjson.com/docs/compare-ndjson-files/)

## HAR Analyzer

Drop a `.har` file exported from Chrome DevTools, Firefox, or any proxy tool and get an instant breakdown.
- **Overview Dashboard** — total requests, transfer size, avg response time, error count
- **Timing Breakdown** — DNS, connect, SSL, wait and receive, for the whole recording and for each request
- **Per-Request Detail** — headers, cookies, request/response body with syntax highlighting, timing, TLS info
- **Filter & Search** — by method, status code, resource type, domain, or response time
- **Clone to API Client** (PRO) — replay any HAR request in the built-in API client, or copy it as cURL

## API Client

REST & GraphQL client built for mobile. Not a full Postman replacement, but covers most real-world workflows.

- **HTTP Methods** — GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS, and GraphQL with variable support
- **Authentication** — Basic, Bearer, API Key, OAuth 2.0 with PKCE, AWS Signature V4
- **Postman Collections & Environments** — import and export both, v2.0 and v2.1, with folder structure and inherited auth
- **cURL Import & Export** — paste from DevTools, export to share
- **Environments & Variables** — `{{variable}}` in the URL, headers and body
- **Timing** — DNS, connect, TLS, wait and download for each request
- **Bodies** — JSON, text, form, multipart text fields, or a file as the body
- **Responses Open in Viewer** — JSON responses go straight into the viewer to navigate, filter, search and export

## Analysis & Query Tools

- **Visual Query Builder** — filters from rules and groups with AND / OR, no code required
- **Regex Builder with Ask AI** (PRO) — test a pattern as you type, or describe it in plain English and get it back. Only your description is sent; your file never leaves the device.
- **SQL & CSV Export** (PRO) — convert JSON to database-ready SQL (MySQL, PostgreSQL, SQLite, SQL Server, Oracle, MariaDB) or CSV
- **Data Masking** (PRO) — redact sensitive fields in a CSV or JSON export
- **Schema Validation** (PRO) — check a file against a JSON Schema
- **Search in Files** (PRO) — see which of many files hold a text, and open them at the match

## More Features

- **Mock API Server** (PRO) — turn your phone into a mock server with your own endpoints and a live request log
- **Sample JSON Generator** — test data from 12 templates or your own JSON Schema, up to 100 GB. Free.
- **Transform JSON** (PRO) — prettify, minify or unescape a whole file
- **Markdown Viewer** — render `.md` files with full formatting, useful for the README bundled with a data export
- **Binary Preview** — see what a `.cbor` or `.msgpack` file holds and its estimated JSON size before converting

## Web Tools

GiantJSON hosts developer tools locally on your phone (PRO). Open a browser on any device on the same network, enter the PIN shown on the phone, and use them. Wi-Fi, USB tethering or USB-C Ethernet. The server is reachable only from your local network — never from the internet or over mobile data.

- **File Transfer** — drag-and-drop or CLI (curl, PowerShell, Python), and pull files back from the phone as a ZIP
- **Shared Clipboard** — copy text in either direction
- **JWT Decoder** — decode header, payload, signature with expiry status, and verify HS256 / RS256
- **Timestamp Converter** — epoch to UTC, local, ISO 8601, auto-format detection
- **JSON Formatter** — format, minify, stringify, or unescape
- **URL Encoder / Decoder** — encode, decode, and parse URL components
- **Hash Generator** — MD5, SHA-1, SHA-256, SHA-512 and HMAC signatures, with hash comparison

## Free and PRO

Reading your data is free, at any file size. That covers the three view modes, archives, filters, bookmarks, the themes, the HAR analyzer, the sample generator, binary conversion, GET requests in the API Client, and Edit Mode and Compare Files for files up to 10 MB.

PRO adds export (JSON, CSV, SQL, schema), regex, Search in files, keyword highlighting, more looks, larger files in Edit Mode and Compare Files, JSON transforms, schema validation, the mock API server, the hosted web tools, the JWT, timestamp, URL and hash tools, and the other HTTP methods. Available as a monthly subscription or a one-time lifetime purchase. The full list: [Free vs PRO](https://giantjson.com/pricing/).

## Documentation

- [Complete Overview](https://giantjson.com/docs/overview/) — the whole app on one page
- [Viewing Large Files](https://giantjson.com/docs/viewing-large-files/)
- [Compare JSON Files](https://giantjson.com/docs/compare-json-files-android/)
- [HAR File Analyzer](https://giantjson.com/docs/har-file-analyzer/)
- [API Client](https://giantjson.com/docs/api-client-android/)
- [JSON to CSV / SQL Export](https://giantjson.com/docs/json-to-csv-export/)
- [Sample JSON Generator](https://giantjson.com/docs/sample-json-generator/)
- [Known Limitations](https://giantjson.com/docs/known-limitations/) — the honest list of what it does not do
- [Privacy Policy](https://giantjson.com/docs/privacy-policy/)

## Support Independent Development

GiantJSON is a one-person project — built and maintained by a solo indie developer. It started as a tool to solve a problem no other app handled well, and evolved into a full developer toolkit.

If it's useful to you, a review on Google Play helps more than you'd think. And if something isn't working right, in-app feedback goes straight to me.

[![Google Play](https://img.shields.io/badge/Download-Google%20Play-brightgreen?style=for-the-badge&logo=google-play)](https://play.google.com/store/apps/details?id=com.giantjsonviewer)

---

© 2026 Kotysoft | [Documentation](https://giantjson.com/docs/) | [Report a Bug](https://github.com/kotysoft/GiantJSON/issues)
