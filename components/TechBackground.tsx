/**
 * TechBackground
 *
 * A high-tech "constellation / plexus" backdrop for the hero:
 *  - An irregular geometric mesh of nodes connected by thin edges.
 *  - Two overlapping clusters that slowly drift in different directions.
 *    Edges only ever connect nodes WITHIN the same cluster, so the mesh
 *    always stays attached — nothing pulls apart as it moves.
 *  - Nodes gently pulse (opacity + scale); a glow dot travels along one
 *    edge in each cluster.
 *  - Soft blue gradient blobs sit behind the mesh for depth.
 *
 * Decorative only: aria-hidden + pointer-events-none, sits behind content.
 * GPU-friendly: only transform/opacity are animated. Motion is disabled
 * under prefers-reduced-motion (handled in globals.css). No layout shift:
 * the SVG is absolutely positioned and scales with the hero.
 */

type Node = { x: number; y: number; r: number };

// Cluster A — left / center of the hero
const NODES_A: Node[] = [
  { x: 80, y: 90, r: 3 },
  { x: 240, y: 60, r: 3 },
  { x: 200, y: 220, r: 4 },
  { x: 60, y: 300, r: 3 },
  { x: 360, y: 180, r: 4 },
  { x: 330, y: 360, r: 3 },
  { x: 150, y: 430, r: 3 },
  { x: 480, y: 90, r: 3 },
  { x: 520, y: 300, r: 4 },
  { x: 420, y: 470, r: 3 },
];
const EDGES_A: [number, number][] = [
  [0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [1, 4], [4, 7],
  [4, 5], [3, 6], [5, 6], [5, 8], [4, 8], [8, 9], [5, 9], [7, 8],
];

// Cluster B — right / center of the hero
const NODES_B: Node[] = [
  { x: 700, y: 80, r: 3 },
  { x: 880, y: 60, r: 3 },
  { x: 760, y: 220, r: 4 },
  { x: 960, y: 180, r: 4 },
  { x: 1080, y: 100, r: 3 },
  { x: 1120, y: 300, r: 3 },
  { x: 900, y: 340, r: 4 },
  { x: 1040, y: 420, r: 3 },
  { x: 780, y: 440, r: 3 },
  { x: 640, y: 300, r: 3 },
];
const EDGES_B: [number, number][] = [
  [0, 1], [0, 2], [1, 2], [2, 3], [1, 3], [3, 4], [3, 5],
  [5, 7], [6, 7], [2, 6], [6, 8], [8, 9], [2, 9], [5, 6], [3, 6],
];

function Cluster({
  nodes,
  edges,
  groupClass,
  travel, // [fromIndex, toIndex] edge the glow dot rides
  travelClass,
}: {
  nodes: Node[];
  edges: [number, number][];
  groupClass: string;
  travel: [number, number];
  travelClass: string;
}) {
  const from = nodes[travel[0]];
  return (
    <g className={groupClass}>
      {edges.map(([a, b], i) => (
        <line
          key={`e${i}`}
          className="plexus-edge"
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
        />
      ))}
      {nodes.map((n, i) => (
        <circle
          key={`n${i}`}
          className={n.r >= 4 ? "plexus-node plexus-node--hub" : "plexus-node"}
          cx={n.x}
          cy={n.y}
          r={n.r}
          style={{
            animationDelay: `${(i % 5) * 0.8}s`,
            animationDuration: `${3.6 + (i % 3) * 0.7}s`,
          }}
        />
      ))}
      {/* Glow dot travels along one edge; starts at the "from" node */}
      <g className={travelClass} transform={`translate(${from.x} ${from.y})`}>
        <circle className="plexus-spark-halo" r={7} />
        <circle className="plexus-spark" r={2.6} />
      </g>
    </g>
  );
}

export default function TechBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Soft blue gradient blobs for depth behind the mesh */}
      <div className="tech-blob tech-blob--one absolute rounded-full" />
      <div className="tech-blob tech-blob--two absolute rounded-full" />

      {/* Geometric node network (constellation / plexus) */}
      <svg
        className="plexus absolute inset-0 h-full w-full"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <Cluster
          nodes={NODES_A}
          edges={EDGES_A}
          groupClass="plexus-group plexus-group--a"
          travel={[2, 4]}
          travelClass="plexus-travel plexus-travel--a"
        />
        <Cluster
          nodes={NODES_B}
          edges={EDGES_B}
          groupClass="plexus-group plexus-group--b"
          travel={[2, 3]}
          travelClass="plexus-travel plexus-travel--b"
        />
      </svg>
    </div>
  );
}
