import { useMemo, useState } from "react";
import { Play, RotateCcw, Search, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. ROBOT NAVIGATION — LIVE PATH PLANNING                                   */
/* -------------------------------------------------------------------------- */

const ROWS = 7;
const COLS = 11;
const START: [number, number] = [1, 1];
const GOAL: [number, number] = [5, 9];

function keyOf(r: number, c: number) {
  return `${r},${c}`;
}

const INITIAL_WALLS = new Set(["0,4", "1,4", "2,4", "3,4", "4,4", "2,7", "3,7", "4,7", "5,7"]);

function solveGrid(
  algo: "BFS" | "Dijkstra" | "A*",
  walls: Set<string>,
): { explored: string[]; path: string[]; reachable: boolean } {
  const startK = keyOf(START[0], START[1]);
  const goalK = keyOf(GOAL[0], GOAL[1]);
  const visited = new Set<string>([startK]);
  const parent = new Map<string, string>();
  const dist = new Map<string, number>([[startK, 0]]);
  const explored: string[] = [];

  const queue: { r: number; c: number; priority: number }[] = [
    { r: START[0], c: START[1], priority: 0 },
  ];

  const dirs = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];

  while (queue.length > 0) {
    if (algo !== "BFS") {
      queue.sort((a, b) => a.priority - b.priority);
    }
    const cur = queue.shift()!;
    const ck = keyOf(cur.r, cur.c);
    explored.push(ck);

    if (ck === goalK) {
      const path: string[] = [];
      let trace: string | undefined = goalK;
      while (trace) {
        path.unshift(trace);
        trace = parent.get(trace);
      }
      return { explored, path, reachable: true };
    }

    const curDist = dist.get(ck) ?? 0;
    for (const [dr, dc] of dirs) {
      const nr = cur.r + dr!;
      const nc = cur.c + dc!;
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      const nk = keyOf(nr, nc);
      if (walls.has(nk) || visited.has(nk)) continue;

      visited.add(nk);
      parent.set(nk, ck);
      const nextDist = curDist + 1;
      dist.set(nk, nextDist);

      const h = Math.abs(nr - GOAL[0]) + Math.abs(nc - GOAL[1]);
      const priority = algo === "A*" ? nextDist + h : nextDist;
      queue.push({ r: nr, c: nc, priority });
    }
  }

  return { explored, path: [], reachable: false };
}

function RobotNavDemo() {
  const [algo, setAlgo] = useState<"BFS" | "Dijkstra" | "A*">("A*");
  const [walls, setWalls] = useState<Set<string>>(() => new Set(INITIAL_WALLS));

  const result = useMemo(() => solveGrid(algo, walls), [algo, walls]);
  const exploredSet = useMemo(() => new Set(result.explored), [result.explored]);
  const pathSet = useMemo(() => new Set(result.path), [result.path]);

  const toggleWall = (r: number, c: number) => {
    const k = keyOf(r, c);
    if (k === keyOf(START[0], START[1]) || k === keyOf(GOAL[0], GOAL[1])) return;
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  const randomize = () => {
    const next = new Set<string>();
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const k = keyOf(r, c);
        if (k === keyOf(START[0], START[1]) || k === keyOf(GOAL[0], GOAL[1])) continue;
        if (Math.random() < 0.24) next.add(k);
      }
    }
    setWalls(next);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          Place obstacles and compare how different algorithms find a route.
        </p>
        <div className="flex flex-wrap gap-1.5">
          {(["BFS", "Dijkstra", "A*"] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAlgo(a)}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em]",
                algo === a
                  ? "border-signal bg-signal/15 text-signal"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {a}
            </button>
          ))}
          <button
            type="button"
            onClick={randomize}
            className="rounded-md border border-border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground hover:border-signal/60 hover:text-signal"
          >
            Random
          </button>
          <button
            type="button"
            onClick={() => setWalls(new Set(INITIAL_WALLS))}
            className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground hover:border-signal/60 hover:text-signal"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>

      <div
        className="grid gap-1 rounded-xl border border-border bg-card/60 p-3"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: ROWS }).map((_, r) =>
          Array.from({ length: COLS }).map((__, c) => {
            const k = keyOf(r, c);
            const isStart = r === START[0] && c === START[1];
            const isGoal = r === GOAL[0] && c === GOAL[1];
            const isWall = walls.has(k);
            const isPath = pathSet.has(k);
            const isExplored = exploredSet.has(k);
            return (
              <button
                key={k}
                type="button"
                onClick={() => toggleWall(r, c)}
                aria-label={`Grid cell ${r + 1},${c + 1}${isWall ? " obstacle" : ""}`}
                className={cn(
                  "aspect-square rounded border text-[0.6rem] font-mono transition-colors",
                  isStart
                    ? "border-foreground bg-foreground text-background font-bold"
                    : isGoal
                      ? "border-signal bg-signal text-signal-foreground font-bold"
                      : isWall
                        ? "border-border bg-foreground/25"
                        : isPath
                          ? "border-signal bg-signal/30"
                          : isExplored
                            ? "border-border/80 bg-secondary"
                            : "border-border/40 bg-background/50 hover:border-signal/50",
                )}
              >
                {isStart ? "S" : isGoal ? "G" : ""}
              </button>
            );
          }),
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4 font-mono text-[0.68rem] uppercase tracking-[0.12em]">
        <span>
          Explored: <strong className="text-foreground">{result.explored.length}</strong>
        </span>
        <span>
          Path length:{" "}
          <strong className="text-signal">
            {result.reachable ? result.path.length - 1 : "Unreachable"}
          </strong>
        </span>
        <span>
          Cost:{" "}
          <strong className="text-foreground">
            {result.reachable ? result.path.length - 1 : "∞"}
          </strong>
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. NETROUTE — INTERACTIVE NETWORK FAILURE LAB                              */
/* -------------------------------------------------------------------------- */

const NET_NODES = [
  { id: "R1", x: 35, y: 90 },
  { id: "R2", x: 115, y: 35 },
  { id: "R3", x: 115, y: 145 },
  { id: "R4", x: 205, y: 35 },
  { id: "R5", x: 205, y: 90 },
  { id: "R6", x: 205, y: 145 },
  { id: "R7", x: 295, y: 90 },
];

const NET_EDGES: [string, string, number][] = [
  ["R1", "R2", 2],
  ["R1", "R3", 4],
  ["R2", "R4", 3],
  ["R2", "R5", 2],
  ["R3", "R5", 2],
  ["R3", "R6", 3],
  ["R4", "R7", 4],
  ["R5", "R7", 3],
  ["R6", "R7", 2],
  ["R4", "R5", 1],
];

function dijkstraNet(
  src: string,
  dst: string,
  downNodes: Set<string>,
  downEdges: Set<string>,
): { path: string[]; cost: number; reachable: boolean } {
  if (downNodes.has(src) || downNodes.has(dst))
    return { path: [], cost: Infinity, reachable: false };
  const dist = new Map<string, number>([[src, 0]]);
  const prev = new Map<string, string>();
  const unvisited = new Set(NET_NODES.map((n) => n.id).filter((id) => !downNodes.has(id)));

  while (unvisited.size > 0) {
    let u: string | null = null;
    let best = Infinity;
    for (const id of unvisited) {
      const d = dist.get(id) ?? Infinity;
      if (d < best) {
        best = d;
        u = id;
      }
    }
    if (!u || best === Infinity) break;
    unvisited.delete(u);
    if (u === dst) break;

    for (const [a, b, w] of NET_EDGES) {
      const ek = `${a}-${b}`;
      if (downEdges.has(ek)) continue;
      const v = a === u ? b : b === u ? a : null;
      if (!v || !unvisited.has(v)) continue;
      const alt = best + w;
      if (alt < (dist.get(v) ?? Infinity)) {
        dist.set(v, alt);
        prev.set(v, u);
      }
    }
  }

  const finalCost = dist.get(dst) ?? Infinity;
  if (finalCost === Infinity) return { path: [], cost: Infinity, reachable: false };

  const path: string[] = [];
  let cur: string | undefined = dst;
  while (cur) {
    path.unshift(cur);
    cur = prev.get(cur);
  }
  return { path, cost: finalCost, reachable: true };
}

function NetRouteDemo() {
  const [downNodes, setDownNodes] = useState<Set<string>>(() => new Set());
  const [downEdges, setDownEdges] = useState<Set<string>>(() => new Set());

  const route = useMemo(
    () => dijkstraNet("R1", "R7", downNodes, downEdges),
    [downNodes, downEdges],
  );

  const isEdgeInPath = (a: string, b: string) => {
    for (let i = 0; i < route.path.length - 1; i++) {
      const u = route.path[i];
      const v = route.path[i + 1];
      if ((u === a && v === b) || (u === b && v === a)) return true;
    }
    return false;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          Click any router (R2–R6) or link to take it offline and observe Dijkstra rerouting.
        </p>
        <button
          type="button"
          onClick={() => {
            setDownNodes(new Set());
            setDownEdges(new Set());
          }}
          className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground hover:border-signal/60 hover:text-signal"
        >
          <RotateCcw className="h-3 w-3" /> Restore network
        </button>
      </div>

      <svg
        viewBox="0 0 330 180"
        className="w-full rounded-xl border border-border bg-card/60 p-2"
        role="img"
        aria-label="Interactive network routing graph"
      >
        {NET_EDGES.map(([a, b, w]) => {
          const na = NET_NODES.find((n) => n.id === a)!;
          const nb = NET_NODES.find((n) => n.id === b)!;
          const ek = `${a}-${b}`;
          const isDown = downEdges.has(ek);
          const active = !isDown && isEdgeInPath(a, b);
          const mx = (na.x + nb.x) / 2;
          const my = (na.y + nb.y) / 2;
          return (
            <g
              key={ek}
              onClick={() =>
                setDownEdges((prev) => {
                  const n = new Set(prev);
                  if (n.has(ek)) n.delete(ek);
                  else n.add(ek);
                  return n;
                })
              }
              className="cursor-pointer"
            >
              <line
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke={isDown ? "currentColor" : active ? "var(--signal)" : "currentColor"}
                strokeOpacity={isDown ? 0.15 : active ? 1 : 0.35}
                strokeWidth={active ? 3 : 2}
                strokeDasharray={isDown ? "4 4" : undefined}
              />
              <circle cx={mx} cy={my} r="8" className="fill-background stroke-border" />
              <text
                x={mx}
                y={my + 3}
                textAnchor="middle"
                className="fill-muted-foreground font-mono text-[8px]"
              >
                {w}
              </text>
            </g>
          );
        })}
        {NET_NODES.map((n) => {
          const isEndpoint = n.id === "R1" || n.id === "R7";
          const isDown = downNodes.has(n.id);
          const inPath = route.path.includes(n.id);
          return (
            <g
              key={n.id}
              onClick={() => {
                if (isEndpoint) return;
                setDownNodes((prev) => {
                  const next = new Set(prev);
                  if (next.has(n.id)) next.delete(n.id);
                  else next.add(n.id);
                  return next;
                });
              }}
              className={isEndpoint ? "" : "cursor-pointer"}
            >
              <circle
                cx={n.x}
                cy={n.y}
                r="14"
                className={
                  isDown
                    ? "fill-background stroke-border opacity-40"
                    : inPath
                      ? "fill-signal/20 stroke-signal"
                      : "fill-card stroke-foreground/50"
                }
                strokeWidth="1.8"
              />
              <text
                x={n.x}
                y={n.y + 3.5}
                textAnchor="middle"
                className="fill-foreground font-mono text-[9px] font-bold"
              >
                {n.id}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center gap-4 font-mono text-[0.68rem] uppercase tracking-[0.12em]">
        <span>
          Route:{" "}
          <strong className="text-signal">
            {route.reachable ? route.path.join(" → ") : "Unreachable"}
          </strong>
        </span>
        <span>
          Hops: <strong>{route.reachable ? route.path.length - 1 : "—"}</strong>
        </span>
        <span>
          Total cost: <strong>{route.reachable ? route.cost : "∞"}</strong>
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. SCREENSHOTIQ — SAMPLE LOCAL SEARCH                                      */
/* -------------------------------------------------------------------------- */

const SAMPLE_CAPTURES = [
  {
    id: "c1",
    title: "Summer Internship Portal — Application Deadline",
    category: "CAREER",
    date: "15 May",
    amount: null,
    text: "Submit resume and GitHub portfolio before 15 May for the AI Engineering internship track.",
    followUp: "Set reminder 3 days before deadline",
  },
  {
    id: "c2",
    title: "Electronics Store — Mechanical Keyboard Price",
    category: "SHOPPING",
    date: "12 Apr",
    amount: "₹4,299",
    text: "Low-profile mechanical keyboard listed at ₹4,299 (down from ₹5,499) during spring sale.",
    followUp: "Compare price change across captures",
  },
  {
    id: "c3",
    title: "CSE Semester Timetable — Morning Classes",
    category: "EDUCATION",
    date: "Mon–Fri",
    amount: null,
    text: "Machine Learning Lab 09:00, Computer Networks 10:30, Database Systems 14:00.",
    followUp: "Pin schedule to weekly review",
  },
  {
    id: "c4",
    title: "Online Course — Computer Vision Specialization",
    category: "LEARNING",
    date: "22 Jun",
    amount: null,
    text: "Recommended PyTorch and OpenCV course covering object detection and camera calibration.",
    followUp: "Add to weekend study list",
  },
];

function ScreenshotIqDemo() {
  const [query, setQuery] = useState("internship");
  const terms = ["internship", "deadline", "price", "classes", "course"];

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_CAPTURES;
    return SAMPLE_CAPTURES.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.text.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Sample local keyword search experience over fictional captures (actual desktop app uses
        RapidOCR + MiniLM embeddings).
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sample screenshots..."
            className="w-full rounded-lg border border-border bg-background/70 py-1.5 pl-8 pr-3 font-mono text-xs outline-none focus:border-signal"
          />
        </div>
        {terms.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setQuery(t)}
            className={cn(
              "rounded-full border px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em]",
              query.toLowerCase() === t
                ? "border-signal bg-signal/15 text-signal"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {matches.length === 0 ? (
        <p className="rounded-xl border border-border bg-card/50 p-4 text-xs text-muted-foreground">
          No sample captures matched &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {matches.map((m) => (
            <div key={m.id} className="rounded-xl border border-border bg-card/60 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="mono-label text-signal">{m.category}</span>
                <span className="mono-label text-muted-foreground">{m.date}</span>
              </div>
              <p className="mt-2 text-xs font-semibold">{m.title}</p>
              <p className="mt-1.5 text-xs text-muted-foreground">{m.text}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2 font-mono text-[0.62rem] text-muted-foreground">
                <span>{m.followUp}</span>
                {m.amount ? <span className="text-signal">{m.amount}</span> : null}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. PROOFAI — VERIFIED ANALYTICS DEMONSTRATION                              */
/* -------------------------------------------------------------------------- */

const SALES_DATA = [
  { product: "Sensor Kit", category: "Hardware", qty: 4, price: 120, returned: false },
  { product: "Compute Module", category: "Hardware", qty: 2, price: 350, returned: false },
  { product: "Vision License", category: "Software", qty: 5, price: 90, returned: false },
  { product: "Telemetry Hub", category: "Hardware", qty: 1, price: 200, returned: true },
  { product: "Edge SDK", category: "Software", qty: 3, price: 110, returned: false },
];

function ProofAiDemo() {
  const [question, setQuestion] = useState<"revenue" | "top-category" | "returns" | "ambiguous">(
    "revenue",
  );

  const output = useMemo(() => {
    if (question === "revenue") {
      const primary = SALES_DATA.reduce((sum, r) => sum + r.qty * r.price, 0);
      const secondary = SALES_DATA.map((r) => r.qty * r.price).reduce((a, b) => a + b, 0);
      return {
        op: "SUM(qty × unit_price)",
        result: `$${primary.toLocaleString()}`,
        verified: primary === secondary,
        note: "Primary reducer and independent map-reduce check match.",
      };
    }
    if (question === "top-category") {
      const totals = new Map<string, number>();
      for (const r of SALES_DATA) {
        totals.set(r.category, (totals.get(r.category) ?? 0) + r.qty * r.price);
      }
      const sorted = [...totals.entries()].sort((a, b) => b[1] - a[1]);
      return {
        op: "GROUP BY category → MAX(revenue)",
        result: `${sorted[0]![0]} ($${sorted[0]![1].toLocaleString()})`,
        verified: true,
        note: `Compared ${sorted.map(([k, v]) => `${k}: $${v}`).join(" vs ")}.`,
      };
    }
    if (question === "returns") {
      const returnedCount = SALES_DATA.filter((r) => r.returned).length;
      const pct = ((returnedCount / SALES_DATA.length) * 100).toFixed(1);
      return {
        op: "COUNT(returned = true) / COUNT(*)",
        result: `${pct}% (${returnedCount} of ${SALES_DATA.length})`,
        verified: true,
        note: "Verified against row-level return flags.",
      };
    }
    return {
      op: "AMBIGUITY_CHECK",
      result: "Clarification required",
      verified: false,
      note: "Incompatible currency units (USD vs EUR) cannot be summed without a verified FX rate.",
    };
  }, [question]);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Simplified demonstration of ProofAI&rsquo;s dual-check analytical verification on sample
        data.
      </p>
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: "revenue", label: "What is the total revenue?" },
          { id: "top-category", label: "Highest-revenue category?" },
          { id: "returns", label: "Return rate?" },
          { id: "ambiguous", label: "Sum USD + EUR sales" },
        ].map((q) => (
          <button
            key={q.id}
            type="button"
            onClick={() => setQuestion(q.id as typeof question)}
            className={cn(
              "rounded-full border px-3 py-1 font-mono text-[0.62rem] transition-colors",
              question === q.id
                ? "border-signal bg-signal/15 text-signal"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {q.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="mono-label text-muted-foreground">{output.op}</span>
          <span
            className={cn(
              "mono-label rounded-full border px-2.5 py-0.5",
              output.verified
                ? "border-signal/50 bg-signal/10 text-signal"
                : "border-border text-muted-foreground",
            )}
          >
            {output.verified ? "Verified" : "Flagged"}
          </span>
        </div>
        <p className="mt-2 font-display text-lg font-bold">{output.result}</p>
        <p className="mt-1 text-xs text-muted-foreground">{output.note}</p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. NIVIBOT — CONCEPTUAL UNDERWATER SAMPLING WORKFLOW                       */
/* -------------------------------------------------------------------------- */

const NIVIBOT_STEPS = [
  "1. Water intake: sample enters enclosed chamber.",
  "2. Settling: suspended particles stabilise before capture.",
  "3. Image capture: camera illuminates and frames sample.",
  "4. Candidate flagging: image analysis marks suspected particles.",
  "5. Logging: coordinates and counts recorded for lab confirmation.",
  "6. Flush: chamber clears for the next sampling cycle.",
];

function NivibotDemo() {
  const [step, setStep] = useState(0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="mono-label text-signal">Conceptual sampling workflow</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => (s + 1) % NIVIBOT_STEPS.length)}
            className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-foreground hover:border-signal/60 hover:text-signal"
          >
            <Play className="h-3 w-3" /> Next stage
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground hover:border-signal/60 hover:text-signal"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card/60 p-4">
        <p className="text-sm font-medium">{NIVIBOT_STEPS[step]}</p>
        <p className="mt-2 text-xs text-muted-foreground">
          Hardware rebuild pending — conceptual workflow illustration only, not live telemetry or
          chemical polymer confirmation.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. COMPACT SIMULATED PREVIEWS FOR REMAINING PROJECTS                       */
/* -------------------------------------------------------------------------- */

function SecondaryPreview({ id }: { id: string }) {
  const [choice, setChoice] = useState(0);

  if (id === "signspeak") {
    const letters = ["A", "B", "C", "L", "O"];
    return (
      <div className="space-y-3">
        <p className="text-xs text-muted-foreground">
          Simulated ISL fingerspelling landmark preview (no camera access required):
        </p>
        <div className="flex flex-wrap gap-2">
          {letters.map((l, i) => (
            <button
              key={l}
              type="button"
              onClick={() => setChoice(i)}
              className={cn(
                "rounded-md border px-3 py-1 font-mono text-xs",
                choice === i
                  ? "border-signal bg-signal/15 text-signal"
                  : "border-border text-muted-foreground",
              )}
            >
              {l}
            </button>
          ))}
        </div>
        <p className="rounded-lg border border-border bg-card/60 p-3 font-mono text-xs">
          Assembled output:{" "}
          <span className="text-signal">{letters.slice(0, choice + 1).join("")}</span>
        </p>
      </div>
    );
  }

  if (id === "lectureiq") {
    const tabs = ["Uploaded Slide Outline", "Generated Study Kit", "Follow-up Q&A"];
    const bodies = [
      "Lecture 04: Graph Search — BFS, DFS, Dijkstra, and A* heuristics (18 slides parsed).",
      "Key Takeaways: BFS guarantees minimum hops; A* uses admissible h(n) to prune search.",
      "Q: Why use A* over Dijkstra? A: A* guides expansion toward the goal using a heuristic.",
    ];
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setChoice(i)}
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-[0.62rem]",
                choice === i
                  ? "border-signal bg-signal/15 text-signal"
                  : "border-border text-muted-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <p className="rounded-lg border border-border bg-card/60 p-3 text-xs text-muted-foreground">
          {bodies[choice]}
        </p>
      </div>
    );
  }

  if (id === "nexcart") {
    const roles = ["Buyer Checkout", "Seller Fulfilment", "Admin Approvals"];
    const details = [
      "Cart groups items across 2 sellers → inventory verified → Stripe payment confirmed.",
      "Seller dashboard receives Socket.IO order alert and updates dispatch status.",
      "Admin reviews seller onboarding status and marketplace order logs.",
    ];
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {roles.map((r, i) => (
            <button
              key={r}
              type="button"
              onClick={() => setChoice(i)}
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-[0.62rem]",
                choice === i
                  ? "border-signal bg-signal/15 text-signal"
                  : "border-border text-muted-foreground",
              )}
            >
              {r}
            </button>
          ))}
        </div>
        <p className="rounded-lg border border-border bg-card/60 p-3 text-xs text-muted-foreground">
          {details[choice]}
        </p>
      </div>
    );
  }

  if (id === "gv-code") {
    const files = ["main.js", "preload.js", "git status"];
    const snippets = [
      "app.whenReady().then(() => createWorkspaceWindow()); // Electron main process",
      "contextBridge.exposeInMainWorld('gvFs', { readDir, writeFile, runTerminal });",
      "On branch main · M src/renderer.js · 2 files staged (simulated workspace status)",
    ];
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {files.map((f, i) => (
            <button
              key={f}
              type="button"
              onClick={() => setChoice(i)}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-[0.65rem]",
                choice === i
                  ? "border-signal bg-signal/15 text-signal"
                  : "border-border text-muted-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <pre className="overflow-x-auto rounded-lg border border-border bg-card/80 p-3 font-mono text-xs text-foreground">
          {snippets[choice]}
        </pre>
      </div>
    );
  }

  if (id === "linkedlens") {
    const modes = ["Original Profile Line", "Suggested Rewrite"];
    const text = [
      "Worked on web projects and AI.",
      "Built FastAPI & React document analytics tools with automated verification and test coverage.",
    ];
    return (
      <div className="space-y-3">
        <div className="flex gap-2">
          {modes.map((m, i) => (
            <button
              key={m}
              type="button"
              onClick={() => setChoice(i)}
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-[0.62rem]",
                choice === i
                  ? "border-signal bg-signal/15 text-signal"
                  : "border-border text-muted-foreground",
              )}
            >
              {m}
            </button>
          ))}
        </div>
        <p className="rounded-lg border border-border bg-card/60 p-3 text-xs text-muted-foreground">
          {text[choice]}
        </p>
      </div>
    );
  }

  // jaron
  const cmds = [
    "Hey JARON, what's my battery percentage?",
    "Open my Downloads",
    "/remember learning goal = Practice Python",
  ];
  const replies = [
    "Simulated response: Battery is at 84% and charging.",
    "Simulated response: Opening ~/Downloads immediately.",
    "Simulated response: Saved note 'learning goal = Practice Python' to SQLite.",
  ];
  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">
        Simulated macOS JARON command preview (no microphone access requested):
      </p>
      <div className="flex flex-wrap gap-1.5">
        {cmds.map((c, i) => (
          <button
            key={c}
            type="button"
            onClick={() => setChoice(i)}
            className={cn(
              "rounded-full border px-2.5 py-1 font-mono text-[0.62rem]",
              choice === i
                ? "border-signal bg-signal/15 text-signal"
                : "border-border text-muted-foreground",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="rounded-lg border border-border bg-card/60 p-3 font-mono text-xs text-foreground">
        <Sparkles className="mr-1.5 inline h-3 w-3 text-signal" />
        {replies[choice]}
      </p>
    </div>
  );
}

export default function ProjectPlayground({ projectId }: { projectId: string }) {
  if (projectId === "robot-navigation") return <RobotNavDemo />;
  if (projectId === "netroute") return <NetRouteDemo />;
  if (projectId === "screenshotiq") return <ScreenshotIqDemo />;
  if (projectId === "proofai-caselens") return <ProofAiDemo />;
  if (projectId === "nivibot") return <NivibotDemo />;
  return <SecondaryPreview id={projectId} />;
}
