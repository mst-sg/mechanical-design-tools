import { RetainedSubmission, submissionSource } from "./RetainedSubmission";
import type { SubmissionTool } from "./submission-types";
import { DrawingToBom } from "./DrawTool";
import { BomCompare } from "./CompareTool";
import { BomCheckTool } from "./BomCheckTool";
import { TitleTool } from "./TitleTool";
import { PidTool } from "./PidTool";
import { RegisterCompare } from "./RegisterCompare";
import { BomModelTool } from "./BomModelTool";
import { ConnectionTableTool } from "./ConnectionTableTool";
import { LineListTool } from "./LineListTool";
import { DeliveryPackageTool } from "./DeliveryPackageTool";
import { tools } from "./catalog";
import { reportUsage } from "./usage";
import { useEffect, useRef, useState } from "react";
export function App({ path }: { path: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const drawing = path.endsWith("/drawing-to-bom"),
    compare = path.endsWith("/bom-compare");
  const active = tools.find((t) => path.endsWith("/" + t.slug));
  const visitId = useRef("");
  useEffect(() => {
    // The trusted child has its own first-party collector. The legacy WP
    // collector is deliberately absent from this private application origin.
    if (
      location.hostname !== "tools.mst-us.ai" &&
      location.hostname !== "mst-sg.com" &&
      !["127.0.0.1", "localhost"].includes(location.hostname)
    )
      return;
    if (
      navigator.doNotTrack === "1" ||
      (navigator as Navigator & { globalPrivacyControl?: boolean })
        .globalPrivacyControl
    )
      return;
    try {
      if (localStorage.getItem("mst_internal_traffic") === "1") return;
    } catch {
      /* Storage may be disabled. */
    }
    visitId.current ||= crypto.randomUUID();
    const body = {
      v: 1,
      eventId: visitId.current,
      tool: active?.slug || "directory",
      source: submissionSource(),
      traffic:
        new URL(location.href).searchParams.get("mst_analytics_test") === "1" ||
        navigator.webdriver
          ? "test"
          : "browser",
    };
    void fetch("/tools-api/v1/visits", {
      method: "POST",
      credentials: "omit",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    })
      .then((response) => response.arrayBuffer())
      .catch(() => {});
  }, [active?.slug]);

  useEffect(() => {
    // One aggregate "select file" count per file-input selection.
    const onChange = (event: Event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || input.type !== "file") return;
      const file = input.files?.[0];
      if (file) reportUsage("select_file", file);
    };
    document.addEventListener("change", onChange, true);
    return () => document.removeEventListener("change", onChange, true);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to tool
      </a>
      <header className="site-header">
        <div className="shell masthead">
          <a
            className="brand"
            href="https://mst-us.ai/"
            target="_top"
            aria-label="MST home"
          >
            MST<span>ENGINEERING INTELLIGENCE</span>
          </a>
          <nav aria-label="Site navigation">
            <a href="https://mst-us.ai/product/" target="_top">
              Product
            </a>
            <a href="https://mst-us.ai/news/" target="_top">
              News
            </a>
            <details>
              <summary>
                Free Tools <span aria-hidden="true">⌄</span>
              </summary>
              <div className="tool-menu">
                <a href="/tools/drawing-to-bom/">Drawing to BOM</a>
                <a href="/tools/pid-tag-check/">P&ID Tag Check</a>
                <a href="/tools/bom-compare/">BOM Compare</a>
                <a href="/tools/bom-model-check/">BOM–Model Check</a>
                <a href="/tools/">All free tools</a>
              </div>
            </details>
            <a
              className="support-link"
              href="https://mst-us.ai/research/"
              target="_top"
            >
              Support
            </a>
            <a
              className="github-link"
              href="https://github.com/mst-sg/mechanical-design-tools"
              target="_blank"
              rel="noopener"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>
      <main id="main" className="shell">
        <div className="page-title">
          <div>
            <a className="breadcrumb" href="/tools/">
              FREE TOOLS
            </a>
            <h1>
              {active?.heading ||
                active?.name ||
                "Small tools. Useful engineering work."}
            </h1>
            <p>
              {active?.subtitle ||
                "Check P&ID tags. Compare BOM revisions. Review drawing data."}
            </p>
          </div>
          <span className="local-note">
            <span aria-hidden="true">●</span>{" "}
            {drawing
              ? "Processed on MST servers"
              : active
                ? "Runs on your device; privately saved"
                : "Free engineering tools"}
            <br />
            <small>
              {drawing
                ? "No sign-in. Private retained files."
                : active
                  ? "Inputs, files and results retained."
                  : "Processing details on each tool."}
            </small>
          </span>
        </div>
        {active ? (
          <fieldset
            className="tool-body"
            disabled={!ready}
            aria-busy={!ready}
            aria-label={`${active.name} controls`}
          >
            <RetainedSubmission
              key={active.slug}
              tool={active.slug as SubmissionTool}
            >
              {active.slug === "line-list-check" ? (
                <LineListTool />
              ) : active.slug === "delivery-package-check" ? (
                <DeliveryPackageTool />
              ) : drawing ? (
                <DrawingToBom />
              ) : compare ? (
                <BomCompare />
              ) : active.slug === "bom-model-check" ? (
                <BomModelTool />
              ) : active.slug === "connection-table-check" ? (
                <ConnectionTableTool />
              ) : active.slug === "bom-check" ? (
                <BomCheckTool />
              ) : active.slug === "drawing-register-compare" ? (
                <RegisterCompare />
              ) : active.slug === "title-block-reader" ? (
                <TitleTool />
              ) : (
                <PidTool />
              )}
            </RetainedSubmission>
          </fieldset>
        ) : (
          <ToolDirectory />
        )}
        {active && <EngineeringDemo />}
      </main>
      <footer className="shell footer">
        <div>
          <strong>MST Open Tools</strong>
          <p>
            {drawing
              ? "Drawing to BOM uploads to MST GPU servers using PaddleOCR. Original files, results and associated usage records are private. Files are kept until you or an MST administrator delete them. Files are not used for model training."
              : active
                ? "Running a tool saves its inputs, original attachments and browser-reported results privately with MST until active deletion. MST administrators can review the records. Files are not used for model training."
                : "Drawing to BOM uses private GPU processing and file storage. Other tools analyze files on your device and save submitted inputs, originals and results privately. Each tool explains its processing and deletion policy."}
          </p>
        </div>
        <div>
          <a
            href="https://github.com/mst-sg/mechanical-design-tools"
            target="_blank"
            rel="noopener"
          >
            Source code & documentation ↗
          </a>
          <a
            href="https://mst-us.ai/contact/?intent=partner#partnerships"
            target="_top"
          >
            Build with MST →
          </a>
          <a
            href={communityUrl(active?.slug)}
            target="_top"
            data-community-link
          >
            Discuss in the engineer community →
          </a>
          <a href="/tools/licenses.html">Open-source licenses</a>
          <a
            href="https://mst-us.ai/privacy/#page-visit-measurement"
            target="_top"
          >
            Page visit privacy
          </a>
        </div>
      </footer>
    </>
  );
}
// Engineer community categories on community.mst-us.ai, matched to each tool's topic.
const COMMUNITY_CATEGORIES: Record<string, string> = {
  "bom-compare": "bom-part-tables",
  "bom-check": "bom-part-tables",
  "bom-model-check": "bom-part-tables",
  "drawing-to-bom": "bom-part-tables",
  "drawing-register-compare": "drawing-compare",
  "title-block-reader": "drawing-compare",
  "pid-tag-check": "pid-recognition",
  "connection-table-check": "pid-recognition",
  "line-list-check": "gas-line-design",
  "delivery-package-check": "free-tools",
};
export function communityUrl(slug?: string) {
  return `https://community.mst-us.ai/community/c/${(slug && COMMUNITY_CATEGORIES[slug]) || "free-tools"}`;
}
function EngineeringDemo() {
  return (
    <section className="guide" aria-labelledby="engineering-demo-title">
      <h2 id="engineering-demo-title">Explore equipment assembly with MST</h2>
      <p>
        See how MST assembles configured equipment from your approved component
        models. Watch the SOLIDWORKS recording, then discuss the workflow your
        engineering team needs.
      </p>
      <div className="related-links">
        <a
          href="https://mst-us.ai/product/#equipment-assembly-demo"
          target="_top"
        >
          Watch the assembly demo →
        </a>
        <a href="https://mst-us.ai/contact/?intent=challenge" target="_top">
          Request a demo for your team →
        </a>
      </div>
    </section>
  );
}
function ToolDirectory() {
  return (
    <>
      <div className="directory">
        {tools.map((tool) => (
          <a
            className="tool-entry"
            href={`/tools/${tool.slug}/`}
            key={tool.slug}
          >
            <span className="tool-drawing" aria-hidden="true">
              <ToolSketch slug={tool.slug} />
            </span>
            <span className="eyebrow">{tool.eyebrow}</span>
            <h2>
              {tool.name} <span>↗</span>
            </h2>
            <p>{tool.description}</p>
            <strong>Open tool →</strong>
          </a>
        ))}
      </div>
      <section className="guide">
        <h2>3D CAD, BIM &amp; visual drawing cloud tools</h2>
        <div className="related-links">
          <a href="https://app.mst-us.ai/2d-to-3d" target="_top">
            2D DXF/DWG to 3D STEP ↗
          </a>
          <a
            href="https://app.mst-us.ai/2d-to-3d/library-driven-assembly"
            target="_top"
          >
            Library-driven 3D STEP assembly ↗
          </a>
          <a
            href="https://app.mst-us.ai/2d-to-3d/revit-equipment-clearance-zone"
            target="_top"
          >
            Equipment to Revit &amp; IFC clearance ↗
          </a>
          <a href="https://app.mst-us.ai/drawing-diff" target="_top">
            Visual 2D drawing comparison ↗
          </a>
          <a href="https://app.mst-us.ai/drawing-clean" target="_top">
            Stamp &amp; watermark remover ↗
          </a>
        </div>
        <p>
          Hosted on MST AI Engineer Cloud (app.mst-us.ai) with free online
          preview and single-file unlock from $2.99, under separate cloud
          service terms.
        </p>
      </section>
      <section className="guide">
        <h2>Learn a complete workflow</h2>
        <div className="related-links">
          <a href="/tools/handbook/#drawing-bom">
            Drawing → checked BOM → revision review
          </a>
          <a href="/tools/handbook/#connections">
            P&amp;ID tags → connection table → review list
          </a>
          <a href="/tools/handbook/#models">
            BOM → model index → corrected handoff
          </a>
          <a href="/tools/handbook/#line-lists">
            Line list → reviewed P&amp;ID records → discrepancies
          </a>
          <a href="/tools/handbook/#delivery-package">
            Required deliverables → folder check
          </a>
          <a href="/tools/handbook/">Engineering tool handbook</a>
        </div>
        <h2>Open code, online tools</h2>
        <p>
          Use these tools here, or inspect and adapt the MIT-licensed source on
          GitHub. Examples use synthetic engineering data. Suggestions for a
          useful mechanical design tool are welcome in the repository.
        </p>
      </section>
    </>
  );
}

function ToolSketch({ slug }: { slug: string }) {
  const paths: Record<string, string> = {
    "line-list-check":
      "M30 30h125v110H30zM30 58h125M30 90h125M70 30v110M215 50h130v80H215zM215 80h130M265 50v80M172 85h24m-8-8 8 8-8 8",
    "delivery-package-check":
      "M30 35h105v100H30zM48 58h65M48 80h65M48 102h45M195 55h52l16 15h88v70H195zM235 104l18 18 42-42",
    "connection-table-check":
      "M12 20h18v18H12z M62 20h18v18H62z M30 29h32 M71 38v22H21V38 M46 21v16",
    "bom-model-check":
      "M35 30h130v115H35zM35 60h130M35 90h130M35 120h130M200 80h30M255 55l45-25 45 25v55l-45 25-45-25zM255 55l45 25 45-25M300 80v55",
    "drawing-to-bom":
      "M35 110V45h70l35 30v65H70zM35 45l35 30h70M70 75v65M175 85h30m-9-7 9 7-9 7M235 35h120v110H235zM235 65h120M235 95h120M235 120h120M273 35v110",
    "bom-check":
      "M45 25h210v120H45zM45 58h210M45 88h210M45 118h210M88 25v120M172 25v120M278 77l19 19 42-46",
    "bom-compare":
      "M45 30h120v110H45zM215 30h120v110H215zM45 58h120M45 88h120M45 116h120M215 58h120M215 88h120M215 116h120M177 85h26m-8-7 8 7-8 7",
    "drawing-register-compare":
      "M45 30h120v110H45zM215 30h120v110H215zM45 58h120M45 88h120M215 58h120M215 88h120M177 85h26m-8-7 8 7-8 7",
    "title-block-reader":
      "M35 20h210v130H35zM35 105h210M118 105v45M180 105v45M60 45h90M60 58h120M266 55h80M266 77h80M266 99h80M266 121h50",
    "pid-tag-check":
      "M30 85h70M140 85h85M275 85h70M120 65v-30M250 65v-30M90 115h60M220 115h60",
  };
  return (
    <svg viewBox="0 0 380 170">
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <path d={paths[slug]} />
        {slug === "pid-tag-check" && (
          <>
            <circle cx="120" cy="85" r="22" />
            <circle cx="250" cy="85" r="22" />
            <path stroke="#a63d1b" d="M305 127l12 12 27-27" />
          </>
        )}
      </g>
    </svg>
  );
}
