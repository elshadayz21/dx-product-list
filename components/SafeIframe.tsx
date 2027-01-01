/** @format */

"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ExternalLink } from "lucide-react";

const LOAD_TIMEOUT_MS = 6000;

interface SafeIframeProps {
  src: string;
  title: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Browsers (Chrome, Brave, …) refuse to load an http:// iframe inside an
 * https:// page ("mixed content"), leaving it blank — this is why dashboards
 * were blank on the LG screen when the app was opened from Vercel.
 * The iframe is still tried (some browsers have insecure content allowed);
 * if an http iframe on an https page hasn't loaded after a few seconds, an
 * "Open dashboard" button is shown that opens it in a new tab, which is allowed.
 */
export default function SafeIframe({ src, title, className, style }: SafeIframeProps) {
  const [blocked, setBlocked] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setBlocked(false);
    setLoaded(false);
    const mixed =
      window.location.protocol === "https:" &&
      src.trim().toLowerCase().startsWith("http:");
    if (!mixed) return;
    const timer = window.setTimeout(() => setBlocked(true), LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [src]);

  if (blocked && !loaded) {
    return (
      <div
        className={className}
        style={{
          ...style,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          padding: 16,
          textAlign: "center",
          background: "#f8fafc",
        }}
      >
        <p style={{ fontSize: 14, color: "#334155", margin: 0 }}>
          This dashboard can&apos;t be shown inside the page on this connection.
        </p>
        <button
          type="button"
          onClick={() => window.open(src, "_blank", "noopener,noreferrer")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#00adef",
            color: "#fff",
            border: "none",
            borderRadius: 10,
            padding: "10px 18px",
            fontSize: 15,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          <ExternalLink size={16} />
          Open dashboard
        </button>
      </div>
    );
  }

  return (
    <iframe
      src={src}
      title={title}
      className={className}
      style={style}
      allowFullScreen
      onLoad={() => setLoaded(true)}
    />
  );
}
