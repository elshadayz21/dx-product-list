/** @format */

"use client";

// Temporary diagnostic page for the LG screen: open /iframe-test on the TV.
// Each dashboard is loaded in a bare iframe with no app layout or styling, so
// we can tell whether blank dashboards come from our UI or from the browser /
// network. Delete this folder once the issue is resolved.

import { useEffect, useState } from "react";
import { products } from "@/constants";

const targets = Array.from(
  new Set(
    products.flatMap((p) => [
      ...(p.dashboard ? [p.dashboard] : []),
      ...(p.iframeUrls ?? []),
    ])
  )
).map((url) => ({
  url,
  name: products
    .filter((p) => p.dashboard === url || p.iframeUrls?.includes(url))
    .map((p) => p.name)
    .join(", "),
}));

export default function IframeTestPage() {
  const [info, setInfo] = useState("");
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setInfo(
      [
        navigator.userAgent,
        `viewport: ${window.innerWidth} x ${window.innerHeight}, dpr ${window.devicePixelRatio}`,
        `page protocol: ${location.protocol}`,
        `CSS inset supported: ${CSS.supports("inset", "0")}`,
        `flex gap supported: ${CSS.supports("gap", "1px")}`,
      ].join("\n")
    );
  }, []);

  return (
    <div style={{ padding: 16, fontFamily: "sans-serif", background: "#fff" }}>
      <h1 style={{ fontSize: 20, margin: "0 0 8px" }}>Iframe test</h1>
      <pre style={{ whiteSpace: "pre-wrap", fontSize: 14, background: "#eee", padding: 8 }}>
        {info || "loading…"}
      </pre>

      {targets.map(({ url, name }) => (
        <div key={url} style={{ marginTop: 16 }}>
          <div style={{ fontSize: 14, marginBottom: 4 }}>
            <b>{name}</b> — {url} —{" "}
            <span style={{ color: loaded[url] ? "green" : "red" }}>
              {loaded[url] ? "load event fired" : "not loaded yet"}
            </span>
          </div>
          <iframe
            src={url}
            title={name}
            width="100%"
            height="400"
            style={{ border: "2px solid #888", display: "block" }}
            onLoad={() => setLoaded((l) => ({ ...l, [url]: true }))}
          />
        </div>
      ))}
    </div>
  );
}
