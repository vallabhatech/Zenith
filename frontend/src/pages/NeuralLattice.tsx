import { lazy, Suspense } from "react";

const KnowledgeGraph = lazy(() =>
  import("@/components/graph/KnowledgeGraph").then((module) => ({ default: module.KnowledgeGraph })),
);

export function NeuralLattice() {
  return (
    <div
      className="w-full h-full bg-[#0d0a0a] relative overflow-hidden"
      style={{ viewTransitionName: "lattice-canvas" }}
    >
      <Suspense fallback={<div className="absolute inset-0 bg-[#0d0a0a]" aria-label="Loading knowledge graph" />}>
        <KnowledgeGraph />
      </Suspense>
    </div>
  );
}
