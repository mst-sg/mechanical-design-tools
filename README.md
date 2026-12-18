# MST Mechanical Design Tools

Free tools for mechanical engineers, used directly on [mst-us.ai](https://mst-us.ai/tools/?utm_source=github&utm_medium=repository&utm_campaign=us_mechanical_tools).

| Tool               | What it finishes                                                                                               | Online                                                                |
| ------------------ | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| P&ID Tag Check     | Read printed tags, correct the list and compare it with reference tags                                         | [Use P&ID Tag Check](https://mst-us.ai/tools/pid-tag-check/?utm_source=github&utm_medium=repository&utm_campaign=us_mechanical_tools)          |
| BOM Compare        | Compare two CSV revisions by part number, review changes, export the difference                                | [Use BOM Compare](https://mst-us.ai/tools/bom-compare/?utm_source=github&utm_medium=repository&utm_campaign=us_mechanical_tools)               |
| Drawing to BOM     | Read an existing parts table from an image or PDF, edit the rows, export Excel or CSV                          | [Use Drawing to BOM](https://mst-us.ai/tools/drawing-to-bom/?utm_source=github&utm_medium=repository&utm_campaign=us_mechanical_tools)         |
| BOM Check          | Find missing values and conflicting or repeated parts, edit without losing custom columns, export reviewed CSV | [Use BOM Check](https://mst-us.ai/tools/bom-check/?utm_source=github&utm_medium=repository&utm_campaign=us_mechanical_tools)                   |
| Title Block Reader | Read labelled drawing fields, review sheets, export a drawing register                                         | [Use Title Block Reader](https://mst-us.ai/tools/title-block-reader/?utm_source=github&utm_medium=repository&utm_campaign=us_mechanical_tools) |

No account, API key or installation is needed for the hosted tools. Source code is open under the MIT license.

## 3D CAD, BIM & Visual Drawing Cloud Tools (`app.mst-us.ai`)

Need editable 3D B-Rep STEP/IFC output or visual revision comparison beyond flat CSV/BOM tables? Try **MST AI Engineer Cloud** — free online 3D preview and built-in sample testing, with single-file commercial export starting at **$2.99**:

| Cloud Tool | What it finishes | Online |
| --- | --- | --- |
| 2D CAD to 3D STEP | Convert orthographic 2D DXF/DWG views into editable B-Rep `.step` solids with OpenCASCADE HLR projection scoring | [Open 2D → 3D STEP](https://app.mst-us.ai/2d-to-3d) |
| Library-Driven 3D Assembly | Assemble 3D STEP fittings from built-in standard catalogs or your own uploaded `.step`/`.stp` part library | [Open Library Assembly](https://app.mst-us.ai/2d-to-3d/library-driven-assembly) |
| Equipment to Revit / IFC Clearance | Generate BIM/IFC/Revit clearance envelopes and MEP zones from multi-view vendor equipment drawings | [Open Equipment to Revit](https://app.mst-us.ai/2d-to-3d/revit-equipment-clearance-zone) |
| Visual 2D Drawing Diff | Overlay PDF/DXF/DWG drawing revisions and detect fake dimensions or silent geometry shifts | [Open Drawing Diff](https://app.mst-us.ai/drawing-diff) |
| Drawing Stamp & Watermark Cleanup | Remove red approval stamps and CAD watermarks from scanned engineering drawings | [Open Drawing Clean](https://app.mst-us.ai/drawing-clean) |

*(Public cloud workbench is built for non-confidential evaluation and self-serve conversions; confidential production drawings and private PDM libraries are supported via MST's on-premise NeuroBox D deployment.)*

## Complete a drawing-to-BOM task

[Run the complete bracket exercise](https://mst-us.ai/tools/handbook/?utm_source=github&utm_medium=repository&utm_campaign=us_drawing_bom_lab#drawing-bom) · [Download the input/output pack](https://mst-us.ai/tools/labs/drawing-bom/drawing-bom-lab.zip?utm_source=github&utm_medium=repository&utm_campaign=us_drawing_bom_lab) · [Read the handbook](https://mst-us.ai/tools/handbook/?utm_source=github&utm_medium=repository&utm_campaign=us_handbook)

**Input:** an MST-created five-row drawing, a deliberately faulty transcription and a revised BOM. **Actions:** read the printed table, correct a misread identifier and quantities, remove an accidental duplicate, export and compare. **Output:** five reviewed rows and a diff with **1 added, 1 removed, 2 changed, 2 unchanged**. This does not infer a BOM from drawing geometry.

[Drawing Register Compare](https://mst-us.ai/tools/drawing-register-compare/?utm_source=github&utm_medium=repository&utm_campaign=us_register_lab) compares drawing registers: compare two drawing-sheet registers by drawing number and sheet; identify changed revision/title labels and export the results. Revision order and release approval are not inferred.

## From a community question to a usable check

| Problem | Prepare and understand | Check and take away |
| --- | --- | --- |
| Exported BOM has repeated identities | [BOM configurations and export scope](https://mst-us.ai/solidworks-bom-part-numbers-configurations/?utm_source=github&utm_medium=repository&utm_campaign=us_practical_growth#duplicate-export) | BOM Check retains custom columns; BOM Compare exports revision differences. |
| P&ID tags, connection records and assigned parts disagree | [Connection-table tutorial](https://mst-us.ai/how-to-read-a-pid/?utm_source=github&utm_medium=repository&utm_campaign=us_practical_growth#connection-table-check) | [Connection Table Check](https://mst-us.ai/tools/connection-table-check/?utm_source=github&utm_medium=repository&utm_campaign=us_practical_growth) finds specific source records and exports their findings. |
| A BOM is sent with missing or stale model references | [Handoff exercise](https://mst-us.ai/tools/handbook/?utm_source=github&utm_medium=repository&utm_campaign=us_practical_growth#models) | [BOM–Model Check](https://mst-us.ai/tools/bom-model-check/?utm_source=github&utm_medium=repository&utm_campaign=us_practical_growth) exports identity/revision and optional file-presence results. |

## Line List Check

Compare a line-list CSV with records reviewed against a P&ID. Map line identity and optional endpoints, size, piping class and service in both inputs. Find missing identities, duplicate records, blank attributes and differing values. Matching preserves case, leading zeros and endpoint order; size labels are not converted. Review the source records before exporting. This tool compares prepared lists, not drawing geometry.

[Run the line-list exercise](https://mst-us.ai/tools/handbook/#line-lists) or [open Line List Check](https://mst-us.ai/tools/line-list-check/). The faulty sample has four specific discrepancies; the corrected sample has none across the selected fields.

## Delivery Package Check

Compare a required-file manifest with selected file names and sizes. Check missing PDF/STEP deliverables, zero-byte files, duplicate requirements and ambiguous filenames. Choose a folder to match relative paths. File contents, actual revisions and native CAD references are not read or approved. Changing inputs invalidates the result; a review checkbox precedes export.

[Run the package exercise](https://mst-us.ai/tools/handbook/#delivery-package) or [open Delivery Package Check](https://mst-us.ai/tools/delivery-package-check/). Downloadable teaching files reproduce an empty STEP, missing PDF and extra note. The corrected set produces zero manifest discrepancies; its fixture contents are explicitly not production engineering deliverables.

## Connection Table Check

Load From tag / To tag records, a unique reviewed tag registry and optional Tag / Part number assignments. The tool flags missing or unknown endpoints, repeated IDs and directed endpoint pairs, self-pairs, unused tags, and missing or ambiguous BOM assignments. Matching preserves case and leading zeros. Findings name the source CSV and record; selecting one highlights the input. Changed inputs clear stale results. CSV export includes every finding.

[Run the worked exercise](https://mst-us.ai/tools/handbook/?utm_source=github&utm_medium=repository&utm_campaign=us_practical_growth#connections) or [download the error/corrected pack](https://mst-us.ai/tools/labs/connection-check/connection-check-lab.zip?utm_source=github&utm_medium=repository&utm_campaign=us_practical_growth). The faulty sample computes 12 review items; the corrected sample computes zero list discrepancies. Parallel lines can legitimately repeat tag pairs. The tool does not infer pipe topology, check physical ports or grant engineering approval.

## BOM–Model Check

The new `/tools/bom-model-check/` route accepts BOM and model-index CSVs with explicit part numbers, revisions and filenames. Optionally select the actual model files to check names and sizes. It finds missing mappings/files, revision conflicts, ambiguous candidates and unused records; source-row buttons and the CSV export retain evidence. It does not read native CAD contents or verify geometry. Try the handoff sample: one metadata match, four review records and one unused model. The [complete correction pack](https://mst-us.ai/tools/labs/model-handoff/model-handoff-lab.zip?utm_source=github&utm_medium=repository&utm_campaign=us_practical_growth) includes explicit synthetic release-owner decisions and corrected tables: five metadata matches, with actual file presence still unchecked.

## Start with a worked example

- **P&ID list reconciliation:** in [P&ID Tag Check](https://mst-us.ai/tools/pid-tag-check/?utm_source=github&utm_medium=repository&utm_campaign=us_mechanical_tools#pid-example), select **Try a sample**, then **Read text**. Review the tags against the drawing and confirm the checkbox. Select **Use sample reference**, then **Compare tags**. Expect three identifiers on both lists, `XV-104` only in the drawing and `TT-103` only in the reference. `PT-101` appears twice on the drawing and once in the reference; these are printed occurrences, not equipment quantities. Locate repeated tags on the source page and export the comparison with source file, page and OCR positions.
- **BOM revision review:** in [BOM Compare](https://mst-us.ai/tools/bom-compare/?utm_source=github&utm_medium=repository&utm_campaign=us_mechanical_tools#bom-example), select **Try sample revisions**, or download [revision A](https://mst-us.ai/tools/samples/bom-revision-a.csv?utm_source=github&utm_medium=repository&utm_campaign=us_mechanical_tools) and [revision B](https://mst-us.ai/tools/samples/bom-revision-b.csv?utm_source=github&utm_medium=repository&utm_campaign=us_mechanical_tools) and open them in the corresponding inputs. Confirm the column mapping and select **Compare BOMs**. Expect one added part, one removed part, two changed parts (material and quantity), and one unchanged part. Export the CSV to review all differences.

Both examples use synthetic data. Their illustrated guides describe expected findings; the tool computes actual results from the reviewed inputs. They are not customer cases or general-accuracy benchmarks.

## Drawing to BOM

1. Select a PNG, JPEG or PDF (up to 25 MB), or try the included synthetic example.
2. Choose the PDF page and crop around the table, including the headers.
3. Extract, review and correct the rows, then download an Excel `.xlsx` or UTF-8 CSV. Excel includes source details and review notes, retains text identifiers and flags unknown quantities without inventing them. Saving or exporting retains the edited draft as a separate reviewed version. Reloading restores the latest saved reviewed version when present; the immutable original recognition result remains available.

This version extracts an **existing printed BOM or parts list**. It does not infer components from geometry, reconstruct assembly structure or guess missing quantities. OCR can confuse similar characters, split wrapped descriptions or assign text to the wrong column. The drawing remains visible for checking. Merged cells, rotated tables and low-resolution scans may need manual correction.

English and Simplified Chinese recognition are available. Header mapping recognizes common English and Chinese names for item, part number, description, quantity and material. Language coverage is not a claim of general drawing accuracy.

## BOM Compare

Load or paste two CSV/TSV files with a header row. Map the part-number and quantity columns; description and material are optional. Matching uses exact, trimmed, **case-sensitive** part numbers. Item order is ignored.

Duplicate or missing part numbers stop comparison. Quantities must be non-negative decimal numbers (at most 1 billion, with up to 6 decimal places), using a dot and no units or thousands separators. The tool does not convert units, aggregate duplicate rows or compare nested assembly structures. A changed part number appears as a removal and an addition. Formula-like exported cells are prefixed with an apostrophe for spreadsheet safety.

## BOM Check

Load a UTF-8 CSV/TSV (up to 4 MB, 10,000 data rows and 100 columns) and confirm the column mapping. Review missing values, invalid quantities, outer whitespace and repeated part numbers. All original columns, including units and revisions, stay editable and are retained in the export. Source row numbers refer to parsed data records after the header, not physical lines in a file with multiline cells. Formula-like cells are escaped in exports.

Rows are never combined automatically. A preview adds quantities only when every other column matches after trimming, except the mapped item number. Different materials, units, revisions or custom fields block combining. Combining keeps the first item label; remove accidental duplicate rows instead of adding their quantities. Undo retains the last ten editing operations. The review checkbox permits export with unresolved values exactly as shown; it is not engineering approval. This is a flat-BOM data check, without unit conversion or assembly interpretation.

## Title Block Reader

Choose up to ten PNG/JPEG/PDF files (25 MB each, 100 MB total), select a PDF page and crop around its title block. Read drawing number, title, revision, material, scale and sheet labels, correct the fields, then add the reviewed sheet to a register. Export a CSV with source filenames and PDF page numbers. Files and pages are reviewed one at a time, not processed as an unattended batch. Adding or exporting a reviewed sheet saves a private record. Export the active register before refreshing if you need the assembled CSV; saved records and originals remain available through Private saved runs.

Suggestions require a recognizable English or Chinese label and its value on the same line. Repeated conflicting labels stay blank. Other layouts need manual entry after reading. OCR can confuse `O` and `0`, miss fields or include nearby text; every field needs source review. Title-block material is not the material of every part in an assembly.

## P&ID Tag Check

Read a cropped drawing and configure the letter prefixes used by your project. Check the suggested tags, add any missed occurrences and compare with a pasted list or a UTF-8 reference CSV containing one `Tag` column. Download the matched, drawing-only and reference-only tags, with occurrence counts. A manual list can also be used without OCR. Reference files are limited to 1 MB and 10,000 entries.

This version supports tags such as `PT-101`, `P-002A` and `TK-12`: one letter prefix, one numeric sequence and an optional letter suffix. Leading zeros are preserved. Comparison normalizes letter case and spaces around hyphens. Split, rotated, symbol-enclosed and project-specific multipart tags may be missed or unsupported. Repeated symbols are counted as text occurrences, not equipment quantities. The tool checks the reviewed lists; it does not validate piping connections, process safety or physical layout.

## Privacy

Drawing to BOM uploads the original PNG/JPEG/PDF to the same-origin MST job service when the visitor chooses Extract BOM. A random job capability protects status, result and deletion; it is retained in browser local storage and an optional downloadable private receipt, never in a URL. Files and results are private on MST's GPU server and retained until the visitor or an administrator deletes them. They are not used for model training. The server stores bounded operational outcomes (received, success, empty, failure, timeout, cancellation, result retrieval/display and export) separately from drawings; anonymous daily aggregates are retained for 180 days. The other nine tools analyze files in browser memory and, when run, upload submitted inputs, exact selected originals and browser-reported results to the private submission service. A selected file that is never run is not uploaded. Saved records survive refresh; the active form and unsaved edits may not. Use Private saved runs or a private receipt to retrieve a record and its originals or delete it. MST administrators can review saved records.

The existing page-view/start/complete/export collector receives no file contents or names. GPC/DNT and internal/QA exclusions still apply to that analytics pipeline. Private records and essential outcome records are separate from optional analytics. They include an anonymous browser identifier, network-derived identifier, preferred request language, page language and estimated Cloudflare network country. Optional supplied email is unverified; none of these establishes identity. DNT/GPC do not disable the private storage required by an explicit tool run. QA job counts are separated. Optional Google Analytics is not loaded on tool pages.

The hosted pages set a restrictive content policy for scripts, workers and connections. No files are sent to third-party inference services. Keep each tool’s processing and retention notice accurate.

## Develop

Requires Node.js 24 or newer.

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run preview
```

Open `http://127.0.0.1:4173/tools/`. Development mode is available with `npm run dev`; the production build provides prerendered HTML and self-hosted worker/model assets.

```sh
npx playwright install chromium webkit
npm run test:e2e
```

CI verifies the server image/PDF rendering and Paddle response contract with a labelled test double, browser OCR for other tools, editable CSV output, revision differences, conservative BOM combining, drawing registers, exact tag reconciliation, cancellation and invalid input, desktop/mobile layout, JavaScript-free discovery, private upload integrity and access denial. Browser console failures are checked; known Tesseract diagnostics about tiny symbol fragments in the P&ID fixture are retained separately in evidence, with all expected tag values still asserted. Fixtures are synthetic and are not customer drawings. Passing these examples is not a benchmark of arbitrary drawing accuracy.

For a standalone release, `MST_TOOLS_BASE_URL` selects the tool origin. The US embedded release has separate root-entry and child-origin checks; follow [US deployment and acceptance](deploy/US-DRAWING-BOM.md) instead of treating a direct child test as a public-entry pass. These flows use owned synthetic fixtures. All ten tools create private QA records and may retain originals. Capture each created capability immediately and verify deletion plus record/original unavailability after testing. Never use customer drawings in automated tests.

## Architecture and release

React/TypeScript provides the interface. [PDF.js](https://mozilla.github.io/pdf.js/) renders a selected PDF page. [PaddleOCR](https://www.paddleocr.ai/latest/en/quick_start.html) reads Drawing-to-BOM text on MST’s GPU through an authenticated private adapter. Title-block and P&ID reading retain local Tesseract.js workers. Long table rules are removed from a temporary recognition image; the source preview remains intact. Word positions and recognizable headers map text into reviewable rows. CSV parsing and revision comparison are deterministic.

`npm run build` produces a static `dist/` directory for mounting at `/tools/`, plus an SHA-256 file manifest in `release.json` and a small sitemap. Dependencies are pinned by `package-lock.json`. Publish only an artifact from a successful main-branch verification run, keep the prior directory for rollback, and verify the public tools after promotion. Drawing-to-BOM requires the private GPU processing service and SQLite metadata store. `npm run build:gateway` produces the trusted HTTPS gateway variant at `/engineering-tools/`.

For the US Drawing-to-BOM release, `npm run build:us-gateway` produces the isolated `tools.mst-us.ai` artifact and `deploy/us-entry` contains the edge shell for the unchanged public URL `https://mst-us.ai/tools/drawing-to-bom/`. Deployment and production acceptance are separate from merging this code; see [the US runbook](deploy/US-DRAWING-BOM.md).

The website's main navigation is maintained separately. Publishing this repository does not by itself change the website theme.

## Contribute

Specific engineering problems, reproducible synthetic examples and PRs are welcome. Do not post customer drawings, proprietary part lists or credentials in public issues. Contact [MST for collaboration](https://mst-us.ai/contact/?intent=partner&utm_source=github&utm_medium=repository&utm_campaign=us_mechanical_tools#partnerships).

MST's [Mechanical Assembly AI](https://mst-us.ai/product/?utm_source=github&utm_medium=repository&utm_campaign=us_mechanical_tools) addresses a separate P&ID-to-equipment-assembly workflow. These utilities do not contain that product engine.

## License

[MIT](LICENSE) for MST tool code and synthetic examples. Runtime libraries and language data retain their original licenses. The build bundles third-party notices at `/tools/licenses.html` and `/tools/THIRD_PARTY_NOTICES.txt`.

## Keep acquisition measures separate

With a repository administrator’s existing `gh` login, run `python3 scripts/github-traffic.py mst-sg/mechanical-design-tools --output /private/path/traffic-YYYY-MM-DD.json`. The script reads GitHub’s rolling 14-day views, clones and popular paths. Save weekly snapshots privately; deduplicate daily UTC rows for a 28-day count. Clones may include CI. Repository views, website GitHub-source page views and actual tool completion are different measures; this collector does not claim task completions. See [GitHub traffic API documentation](https://docs.github.com/en/rest/metrics/traffic).


### Drawing-to-BOM job service

See [server deployment and data contract](docs/server-processing.md). Use Node 24. Run `npm run build`, start `npm run start:jobs`, then `npm run preview`; the local preview proxies `/tools-api/` to loopback port 4174. The browser suite starts its own bounded local service. `npm run test:server` verifies PNG/PDF rendering, the Paddle HTTP contract and negative access/resource paths. Real GPU inference is a separate required release gate. No third-party inference service is used.

## Related MST B-Rep AI, SEMI F78 IGS & P&ID-to-3D Resources

- **MST-BRepA v5 Benchmarks & Offline STEP Audit Kit (MIT)**: 26M B-Rep model benchmarks (MFCAD++ 99.87% mIoU, 83.95% 3D Port Seg, 0.07 ms pure-CPU PDM 3D duplicate search, SOLIDWORKS 2024 SP5 verified `.bas` macros) + zero-upload local STEP folder duplicate pre-auditor -> https://github.com/mst-sg/mst-brepa-benchmark
- **Live Dumb STEP -> SOLIDWORKS Feature Tree & PDM 3D Duplicate Audit**: https://app.mst-us.ai/step-to-feature-tree · https://app.mst-us.ai/pdm-duplicate-search
- **MST CAD MCP Server (MIT, 13 Tools for Claude / Cursor / Windsurf / Antigravity)**: `npx -y github:mst-sg/mst-cad-mcp` -> https://github.com/mst-sg/mst-cad-mcp
- **Open-Source MIT SEMI F78 IGS 1.125" & 1.500" 3D STEP Library**: 30 clean-room OpenCASCADE B-Rep substrate blocks & surface-mount valves/MFC/filters + 2 assembled Gas Box packs (`STEP` + BOM CSV + SOLIDWORKS VBA macro) -> https://github.com/mst-sg/semi-f78-igs-step-library
- **Live P&ID -> 3D Semiconductor Gas-Box Studio (Free 3D Preview)**: 1-click switch between SEMI F78 IGS 1.125" / 1.500" and 1/4" VCR orbital-weld -> https://app.mst-us.ai/pid-to-3d
