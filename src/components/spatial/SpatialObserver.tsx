import type { ReactNode } from "react";
import type { SectionId } from "@/store/useStageStore";

export function SpatialObserver({
  sectionId,
  children,
}: {
  sectionId: SectionId;
  children: ReactNode;
}) {
  return <div data-spatial-section={sectionId}>{children}</div>;
}
