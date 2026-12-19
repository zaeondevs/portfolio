import type React from "react";

type HeadingTag = "h1" | "h2" | "h3" | "p";

interface AnimatedHeadingProps {
  text: string;
  as?: HeadingTag;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
}

/*
 * Word-by-word reveal driven by a CSS animation (see .reveal-word in globals.css).
 * CSS runs as soon as the HTML is painted, so the heading never sits blank
 * while JavaScript loads, and reduced-motion users get the text with no motion.
 */
export function AnimatedHeading({
  text,
  as = "h1",
  className,
  style,
  delay = 0,
  stagger = 0.055,
}: Readonly<AnimatedHeadingProps>) {
  const Tag = as;
  const words = text.split(" ");

  return (
    <Tag className={className} style={style} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden
          className="reveal-word-mask"
          style={{ marginRight: index === words.length - 1 ? 0 : "0.22em" }}
        >
          <span className="reveal-word" style={{ animationDelay: `${delay + index * stagger}s` }}>
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
