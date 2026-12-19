/* Static "how I build" diagram for the hero: the event-driven microservice shape
   used across Zinnia, Archer and TCS. Pure SVG + CSS, no client JS. */

type Box = { id: string; x: number; y: number; w: number; label: string; sub?: string; accent?: boolean };

const H = 50;

const boxes: Box[] = [
  { id: "gateway", x: 8, y: 95, w: 116, label: "API Gateway", sub: "REST · GraphQL" },
  { id: "svc1", x: 164, y: 15, w: 128, label: "Spring Boot", sub: "microservice" },
  { id: "svc2", x: 164, y: 95, w: 128, label: "Spring Boot", sub: "microservice" },
  { id: "svc3", x: 164, y: 175, w: 128, label: "Spring Boot", sub: "microservice" },
  { id: "kafka", x: 332, y: 95, w: 96, label: "Kafka", sub: "event bus", accent: true },
  { id: "mongo", x: 468, y: 15, w: 110, label: "MongoDB" },
  { id: "postgres", x: 468, y: 95, w: 110, label: "PostgreSQL" },
  { id: "redis", x: 468, y: 175, w: 110, label: "Redis", sub: "cache" },
];

const edges: [string, string][] = [
  ["gateway", "svc1"],
  ["gateway", "svc2"],
  ["gateway", "svc3"],
  ["svc1", "kafka"],
  ["svc2", "kafka"],
  ["svc3", "kafka"],
  ["kafka", "mongo"],
  ["kafka", "postgres"],
  ["kafka", "redis"],
];

const byId = Object.fromEntries(boxes.map((b) => [b.id, b]));

function edgePath(fromId: string, toId: string) {
  const a = byId[fromId];
  const b = byId[toId];
  const x1 = a.x + a.w;
  const y1 = a.y + H / 2;
  const x2 = b.x;
  const y2 = b.y + H / 2;
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

export function ArchitectureDiagram() {
  return (
    <figure className="glass-card arch-diagram" aria-label="Diagram of an event-driven microservice architecture: an API gateway routes to Spring Boot microservices that publish to Kafka, feeding MongoDB, PostgreSQL and Redis.">
      <div className="arch-diagram__bar">
        <span>HOW I BUILD</span>
        <span>EVENT-DRIVEN MICROSERVICES</span>
      </div>

      <svg viewBox="0 0 586 240" role="presentation" style={{ width: "100%", height: "auto", display: "block" }}>
        {edges.map(([from, to]) => (
          <g key={`${from}-${to}`}>
            <path d={edgePath(from, to)} fill="none" stroke="var(--border-default)" strokeWidth={1.25} />
            <path d={edgePath(from, to)} fill="none" className="arch-flow" strokeWidth={1.5} />
          </g>
        ))}

        {boxes.map((b) => (
          <g key={b.id}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={H}
              rx={8}
              fill={b.accent ? "var(--text-primary)" : "var(--bg-primary)"}
              stroke={b.accent ? "var(--text-primary)" : "var(--border-strong, var(--border-default))"}
              strokeWidth={1.25}
            />
            <text
              x={b.x + b.w / 2}
              y={b.sub ? b.y + 22 : b.y + H / 2 + 5}
              textAnchor="middle"
              fill={b.accent ? "var(--text-inverse)" : "var(--text-primary)"}
              style={{ fontSize: 15, fontWeight: 650, fontFamily: "var(--font-sans, inherit)" }}
            >
              {b.label}
            </text>
            {b.sub && (
              <text
                x={b.x + b.w / 2}
                y={b.y + 38}
                textAnchor="middle"
                fill={b.accent ? "var(--text-inverse)" : "var(--text-muted)"}
                style={{ fontSize: 11.5, fontFamily: "var(--font-mono)", opacity: b.accent ? 0.75 : 1 }}
              >
                {b.sub}
              </text>
            )}
          </g>
        ))}
      </svg>

      <figcaption className="arch-diagram__bar arch-diagram__bar--bottom">
        <span>Java · Spring Boot · Kafka · Docker · AWS</span>
        <span>Zinnia · Archer · TCS</span>
      </figcaption>
    </figure>
  );
}
