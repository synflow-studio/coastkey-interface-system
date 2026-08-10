type TruthMode =
  | "source-backed"
  | "runtime-adapter-backed"
  | "fixture-only"
  | "staging-only"
  | "reference-only"
  | "diagnostic"

type ContractBoundary =
  | "Product UI Kit"
  | "Product Components"
  | "Product Component Blocks"
  | "Product Page Layouts"
  | "Runtime Adapter"
  | "Shared Baseline"

export type ReferenceSurfaceMetadata = {
  route: string
  title: string
  truthMode: TruthMode
  contractBoundary: ContractBoundary
  sourceFiles: string[]
  runtimeConsumers: string[]
  validation: string[]
}

export const coastalSpotDetailReference: ReferenceSurfaceMetadata = {
  route: "/spots/blue-harbor-club",
  title: "Coastal Spot Detail Page",
  truthMode: "source-backed",
  contractBoundary: "Product Page Layouts",
  sourceFiles: ["src/layouts/CoastalSpotDetailPageLayout.tsx"],
  runtimeConsumers: ["src/pages/CoastalSpotDetailPage.tsx"],
  validation: ["typecheck", "component tests", "responsive browser review"],
}
