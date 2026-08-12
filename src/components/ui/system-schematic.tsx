"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Node {
  id: string;
  x: number;
  y: number;
  label: string;
  type: "database" | "compute" | "agent" | "gateway";
}

const nodes: Node[] = [
  { id: "ingestion", x: 100, y: 150, label: "Rust Ingestion", type: "gateway" },
  { id: "timescale", x: 250, y: 100, label: "TimescaleDB", type: "database" },
  { id: "mongodb", x: 250, y: 200, label: "MongoDB News", type: "database" },
  { id: "regime", x: 400, y: 150, label: "Regime Detector", type: "compute" },
  { id: "montecarlo", x: 550, y: 100, label: "Monte Carlo", type: "compute" },
  { id: "optimizer", x: 550, y: 200, label: "Portfolio Optimizer", type: "agent" },
  { id: "master", x: 700, y: 150, label: "Master System", type: "gateway" },
];

const connections = [
  { from: "ingestion", to: "timescale" },
  { from: "ingestion", to: "mongodb" },
  { from: "timescale", to: "regime" },
  { from: "mongodb", to: "regime" },
  { from: "regime", to: "montecarlo" },
  { from: "regime", to: "optimizer" },
  { from: "montecarlo", to: "master" },
  { from: "optimizer", to: "master" },
];

export function SystemSchematic() {
  const shouldReduce = useReducedMotion();
  const [activeNode, setActiveNode] = useState<string | null>(null);

  return (
    <div
      className="glass-card floating-element"
      style={{
        width: "100%",
        aspectRatio: "4/3",
        padding: "1.5rem",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Telemetry HUD */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          color: "var(--text-faint)",
          borderBottom: "0.5px solid var(--border-default)",
          paddingBottom: "0.5rem",
        }}
      >
        <span>SYS.TELEMETRY // ACTIVE</span>
        <span>INDEX: NIFTY50 • BTC/USD</span>
      </div>

      {/* SVG Canvas */}
      <div style={{ flex: 1, position: "relative", marginTop: "1rem" }}>
        <svg
          viewBox="0 0 800 300"
          style={{ width: "100%", height: "100%", overflow: "visible" }}
        >
          {/* Connection Lines */}
          {connections.map((conn, idx) => {
            const fromNode = nodes.find((n) => n.id === conn.from);
            const toNode = nodes.find((n) => n.id === conn.to);
            if (!fromNode || !toNode) return null;

            const isActive = activeNode === conn.from || activeNode === conn.to;

            return (
              <g key={idx}>
                <motion.line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke={isActive ? "var(--text-primary)" : "var(--border-default)"}
                  strokeWidth={isActive ? 1.5 : 0.75}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: idx * 0.05 }}
                />
                {isActive && !shouldReduce && (
                  <motion.circle
                    r="3"
                    fill="var(--text-primary)"
                    initial={{ offsetDistance: "0%" }}
                    animate={{ offsetDistance: "100%" }}
                    style={{
                      offsetPath: `M ${fromNode.x} ${fromNode.y} L ${toNode.x} ${toNode.y}`,
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const isHovered = activeNode === node.id;

            return (
              <g
                key={node.id}
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
                style={{ cursor: "pointer" }}
              >
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={isHovered ? 12 : 8}
                  fill={isHovered ? "var(--text-primary)" : "var(--bg-primary)"}
                  stroke="var(--text-primary)"
                  strokeWidth={2}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
                <text
                  x={node.x}
                  y={node.y - 18}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  style={{
                    fontSize: "0.68rem",
                    fontFamily: "var(--font-mono)",
                    fontWeight: isHovered ? 700 : 500,
                  }}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Footer Details */}
      <div
        style={{
          borderTop: "0.5px solid var(--border-default)",
          paddingTop: "0.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "var(--font-mono)",
          fontSize: "0.65rem",
          color: "var(--text-faint)",
        }}
      >
        <span>ACTIVE_NODE: {activeNode ? activeNode.toUpperCase() : "NONE"}</span>
        <span>SYS_STATUS: NOMINAL</span>
      </div>
    </div>
  );
}
