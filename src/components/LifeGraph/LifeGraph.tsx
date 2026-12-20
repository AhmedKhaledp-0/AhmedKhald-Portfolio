import { useLayoutEffect, useMemo, useRef, useState } from "react";

// ─── Data ──────────────────────────────────────────────

interface CommitDatum {
  id: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
}

interface BranchDatum {
  id: string;
  name: string;
  color: string;
  parent: string;
  startCommit: string;
  mergeCommit: string | null;
  commits: CommitDatum[];
}

interface Commit extends CommitDatum {
  branchId: string;
  branchName: string;
  color: string;
  timestamp: number;
  yIndex: number;
  renderX: number;
  renderY: number;
}

interface Branch extends BranchDatum {
  startYIndex: number;
  endYIndex: number;
  isOpen: boolean;
}

const BRANCHES: BranchDatum[] = [
  {
    id: "main",
    name: "Life (Main)",
    color: "#3fb950",
    parent: "",
    startCommit: "",
    mergeCommit: null,
    commits: [
      { id: "born", title: "Born", date: "2004-03-22", description: "Started my journey in Egypt.", tags: ["life"] },
      { id: "primary", title: "Went to Primary School", date: "2009-09-15", description: "Beginning of primary education (6 years).", tags: ["education"] },
      { id: "prep", title: "Moved to Prep School", date: "2015-09-15", description: "Transition to preparatory education (3 years).", tags: ["education"] },
      { id: "secondary", title: "Hit Secondary School", date: "2018-09-15", description: "Beginning of secondary education (3 years).", tags: ["education"] },
      { id: "college", title: "Started Uni", date: "2021-09-20", description: "Joined the Faculty of Navigation Science and Space Technology (5 years).", tags: ["education", "university"] },
      { id: "ieee-conclusion", title: "Wrapped up IEEE", date: "2025-11-15", description: "Concluded my active involvement in IEEE activities.", tags: ["volunteering", "ieee"] },
      { id: "graduation", title: "Finally Graduated", date: "2026-07-12", description: "Completed bachelor's degree in Navigation Science and Space Technology.", tags: ["achievement", "education"] },
      { id: "military-journey", title: "Military Time", date: "2026-08-01", description: "Started mandatory military journey after college.", tags: ["service"] },
    ],
  },
  {
    id: "ieee",
    name: "IEEE Activities",
    color: "#2f81f7",
    parent: "main",
    startCommit: "college",
    mergeCommit: "ieee-conclusion",
    commits: [
      { id: "ieee-BNS Structure Member", title: "Joined IEEE", date: "2022-10-10", description: "Became a mechanical structure member in the IEEE BNS chapter.", tags: ["volunteering", "ieee"] },
      { id: "ieee-BNS Advanced Structure Member", title: "Advanced Mechanical Structure Member", date: "2023-11-01", description: "Promoted to advanced mechanical structure member role.", tags: ["teaching", "leadership"] },
      { id: "ieee-BNS Head of Frontend Committee", title: "Became Frontend Lead at IEEE", date: "2024-12-20", description: "Led the frontend committee and managed technical activities.", tags: ["leadership", "management"] },
    ],
  },
  {
    id: "frontend-work",
    name: "Frontend Career",
    color: "#a371f7",
    parent: "main",
    startCommit: "college",
    mergeCommit: null,
    commits: [
      { id: "work-start", title: "Got First Dev Gig", date: "2024-12-01", description: "Began working remotely as a frontend developer.", tags: ["career", "work"] },
      { id: "work-platform", title: "Shipped Learning Platform", date: "2025-05-01", description: "Finished redesigning the learning platform frontend.", tags: ["project"] },
      { id: "work-end", title: "Wrapped First Gig", date: "2025-06-30", description: "Successfully completed the remote contract.", tags: ["career", "achievement"] },
    ],
  },
  {
    id: "military-service",
    name: "Military Service",
    color: "#f7a371",
    parent: "main",
    startCommit: "military-journey",
    mergeCommit: null,
    commits: [
      { id: "military-start", title: "Reporting for Duty", date: "2026-08-01", description: "Lets see How this works.", tags: ["service"] },
      { id: "military-training-start", title: "Training Phase", date: "2026-10-11", description: "Undergoing basic military training.", tags: ["service", "training"] },
      { id: "military-training-end", title: "Training Complete", date: "2026-12-16", description: "Successfully completed basic military training.", tags: ["service", "achievement"] },
    ],
  }
];

// ─── Constants ─────────────────────────────────────────

const Y_STEP = 70;
const X_STEP = 70;
const RADIUS = 6;
const LABEL_OFFSET_X = 14;
const FO_WIDTH = 340;

function mockHash(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
  return Math.abs(hash).toString(16).substring(0, 7).padStart(7, "0");
}

// ─── Processing ────────────────────────────────────────

interface ProcessedData {
  commits: Commit[];
  branches: Branch[];
  columnMap: Map<string, number>;
  viewBox: string;
  originY: number;
}

function processData(): ProcessedData {
  const flat: Commit[] = [];
  const commitMap = new Map<string, Commit>();

  BRANCHES.forEach((b) => {
    b.commits.forEach((c) => {
      const commit: Commit = {
        ...c,
        branchId: b.id,
        branchName: b.name,
        color: b.color,
        timestamp: new Date(c.date).getTime(),
        yIndex: 0,
        renderX: 0,
        renderY: 0,
      };
      flat.push(commit);
      commitMap.set(c.id, commit);
    });
  });

  flat.sort((a, b) => {
    if (a.timestamp !== b.timestamp) return a.timestamp - b.timestamp;
    if (a.branchId === "main") return -1;
    if (b.branchId === "main") return 1;
    return 0;
  });

  flat.forEach((c, i) => { c.yIndex = i; });

  const total = flat.length;
  const branches: Branch[] = BRANCHES.map((b) => {
    if (b.id === "main") return { ...b, startYIndex: 0, endYIndex: total - 1, isOpen: false };
    const startC = commitMap.get(b.startCommit);
    if (!startC) return null;
    const startY = startC.yIndex;
    let endY: number;
    let isOpen = false;
    if (b.mergeCommit) {
      const mergeC = commitMap.get(b.mergeCommit);
      endY = mergeC ? mergeC.yIndex : total - 1;
    } else {
      endY = total - 1;
      isOpen = true;
    }
    return { ...b, startYIndex: startY, endYIndex: endY, isOpen };
  }).filter(Boolean) as Branch[];

  const colMap = new Map<string, number>();
  colMap.set("main", 0);

  const occupied = new Map<number, Set<number>>();
  const mark = (col: number, sY: number, eY: number) => {
    if (!occupied.has(col)) occupied.set(col, new Set());
    const set = occupied.get(col)!;
    for (let y = sY; y <= eY; y++) set.add(y);
  };
  mark(0, 0, total - 1);

  branches.forEach((branch) => {
    if (branch.id === "main") return;
    const parentCol = colMap.get(branch.parent)!;
    let assigned = 0;
    let offset = 1;
    let found = false;
    while (!found) {
      for (const sign of [1, -1]) {
        const test = parentCol + offset * sign;
        let free = true;
        if (occupied.has(test)) {
          const set = occupied.get(test)!;
          for (let y = branch.startYIndex; y <= branch.endYIndex; y++) {
            if (set.has(y)) { free = false; break; }
          }
        }
        if (free) { assigned = test; found = true; break; }
      }
      offset++;
    }
    colMap.set(branch.id, assigned);
    mark(assigned, branch.startYIndex, branch.endYIndex);
  });

  const originY = (total + 2) * Y_STEP;

  flat.forEach((c) => {
    const col = colMap.get(c.branchId) ?? 0;
    c.renderX = col * X_STEP;
    c.renderY = originY - c.yIndex * Y_STEP;
  });

  // viewBox bounding box
  const pad = 50;
  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  flat.forEach((c) => {
    const col = colMap.get(c.branchId) ?? 0;
    minX = Math.min(minX, c.renderX);
    maxX = Math.max(maxX, c.renderX);
    if (col < 0) {
      minX = Math.min(minX, c.renderX - FO_WIDTH - LABEL_OFFSET_X);
    } else {
      maxX = Math.max(maxX, c.renderX + LABEL_OFFSET_X + FO_WIDTH);
    }
    minY = Math.min(minY, c.renderY);
    maxY = Math.max(maxY, c.renderY);
  });
  minX -= pad;
  maxX += pad;
  const topY = Math.min(minY - Y_STEP * 0.75 - pad, flat[0]?.renderY ?? 0);
  const bottomY = maxY + pad;
  const vw = maxX - minX;
  const vh = bottomY - topY;

  return { commits: flat, branches, columnMap: colMap, originY, viewBox: `${minX} ${topY} ${vw} ${vh}` };
}

// ─── Component ─────────────────────────────────────────

const LifeGraph = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [tooltip, setTooltip] = useState<{ commit: Commit; x: number; y: number } | null>(null);

  useLayoutEffect(() => {
    setReady(true);
  }, []);

  const data = useMemo(() => processData(), []);

  if (!ready) return null;

  const { commits, branches, columnMap, viewBox } = data;

  const branchPath = (branch: Branch): string => {
    if (branch.id === "main") {
      return `M 0 ${commits[0].renderY} L 0 ${commits[commits.length - 1].renderY - Y_STEP * 0.75}`;
    }
    const pCol = columnMap.get(branch.parent)!;
    const mCol = columnMap.get(branch.id)!;
    const pX = pCol * X_STEP;
    const mX = mCol * X_STEP;
    const sY = commits.find((c) => c.id === branch.startCommit)?.renderY ?? 0;
    const eY = commits.find((c) => c.id === (branch.mergeCommit ?? ""))?.renderY ?? commits[commits.length - 1]?.renderY ?? 0;
    const half = Y_STEP / 2;
    let d = `M ${pX} ${sY} C ${pX} ${sY - half}, ${mX} ${sY - half}, ${mX} ${sY - Y_STEP}`;
    if (branch.isOpen) {
      d += ` L ${mX} ${eY - Y_STEP * 0.75}`;
    } else {
      d += ` L ${mX} ${eY + Y_STEP} C ${mX} ${eY + half}, ${pX} ${eY + half}, ${pX} ${eY}`;
    }
    return d;
  };

  return (
    <section id="life-graph" aria-label="Life timeline" className="relative py-10 lg:py-16 overflow-hidden bg-zinc-50 dark:bg-zinc-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-4">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
            <span className="text-zinc-900 dark:text-zinc-100">My Life</span>{" "}
            <span className="text-zinc-700 dark:text-zinc-300">Timeline</span>
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            A Git-style graph of my journey from birth to graduation
          </p>
        </div>

        <div
          ref={containerRef}
            className="w-full overflow-x-auto overflow-y-hidden"
        >
          <svg
            viewBox={viewBox}
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto"
            style={{ display: "block" }}
          >
            {branches.map((branch) => (
              <path
                key={branch.id}
                d={branchPath(branch)}
                fill="none"
                stroke={branch.color}
                strokeWidth={3}
                strokeLinecap="round"
                opacity={0.85}
              />
            ))}

            {commits.map((commit) => {
              const col = columnMap.get(commit.branchId) ?? 0;
              const isLeft = col < 0;
              return (
                <g key={commit.id}>
                  <circle
                    cx={commit.renderX}
                    cy={commit.renderY}
                    r={RADIUS}
                    fill={commit.color}
                    strokeWidth={2.5}
                    className="stroke-zinc-100 dark:stroke-zinc-800 cursor-pointer"
                    onMouseEnter={(e) => {
                      e.currentTarget.setAttribute("r", "9");
                      e.currentTarget.style.filter = `drop-shadow(0 0 8px ${commit.color})`;
                      const rect = e.currentTarget.getBoundingClientRect();
                      setTooltip({ commit, x: rect.left + rect.width / 2, y: rect.top });
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.setAttribute("r", String(RADIUS));
                      e.currentTarget.style.filter = "none";
                      setTooltip(null);
                    }}
                  />
                  <foreignObject
                    x={isLeft ? commit.renderX - FO_WIDTH - LABEL_OFFSET_X : commit.renderX + LABEL_OFFSET_X}
                    y={commit.renderY - 16}
                    width={FO_WIDTH}
                    height={32}
                    style={{ pointerEvents: "none" }}
                  >
                    <div className={`flex items-center gap-2 h-full w-full ${isLeft ? "justify-end" : "justify-start"}`}>
                      <span className="text-[13px] font-medium whitespace-nowrap text-zinc-800 dark:text-zinc-200">
                        {commit.title}
                      </span>
                      <span className="text-[11px] font-mono whitespace-nowrap flex gap-1.5 items-center text-zinc-400 dark:text-zinc-500">
                        <span className="text-zinc-500 dark:text-zinc-400">{mockHash(commit.id)}</span>
                        <span>{commit.date}</span>
                      </span>
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {tooltip && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{
            left: tooltip.x,
            top: tooltip.y - 8,
            transform: "translate(-50%, -100%)",
          }}
        >
          <div className="rounded-lg px-3 py-2 text-sm shadow-lg border bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
            <div className="font-bold text-zinc-900 dark:text-zinc-100 mb-0.5">{tooltip.commit.title}</div>
            <div className="text-xs font-mono mb-1 text-zinc-500 dark:text-zinc-400">{tooltip.commit.date}</div>
            <div className="text-sm text-zinc-700 dark:text-zinc-300">{tooltip.commit.description}</div>
          </div>
        </div>
      )}

    </section>
  );
};

export default LifeGraph;
