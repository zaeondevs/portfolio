interface TagProps {
  children: React.ReactNode;
  className?: string;
}

export function Tag({ children, className = "" }: TagProps) {
  return (
    <span
      className={`tag ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "0.2rem 0.65rem",
        fontSize: "0.72rem",
        fontWeight: 500,
        border: "1px solid var(--border-default)",
        borderRadius: "999px",
        color: "var(--text-secondary)",
        background: "transparent",
        letterSpacing: "0.01em",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}
