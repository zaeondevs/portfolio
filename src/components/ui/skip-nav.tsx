"use client";

export function SkipNav() {
  return (
    <a
      href="#main-content"
      style={{
        position: "absolute",
        left: "-9999px",
        top: "auto",
        width: "1px",
        height: "1px",
        overflow: "hidden",
        zIndex: -1,
      }}
      onFocus={(e) => {
        const el = e.currentTarget;
        el.style.position = "fixed";
        el.style.top = "1rem";
        el.style.left = "1rem";
        el.style.width = "auto";
        el.style.height = "auto";
        el.style.overflow = "visible";
        el.style.zIndex = "200";
        el.style.background = "var(--bg-inverse)";
        el.style.color = "var(--text-inverse)";
        el.style.padding = "0.5rem 1rem";
        el.style.borderRadius = "6px";
        el.style.fontSize = "0.875rem";
        el.style.fontWeight = "600";
        el.style.textDecoration = "none";
      }}
      onBlur={(e) => {
        const el = e.currentTarget;
        el.style.position = "absolute";
        el.style.left = "-9999px";
        el.style.width = "1px";
        el.style.height = "1px";
        el.style.overflow = "hidden";
        el.style.zIndex = "-1";
      }}
    >
      Skip to main content
    </a>
  );
}
