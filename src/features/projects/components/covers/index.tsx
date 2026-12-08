import type { ProjectCover } from "../../types";
import { AgenticCover } from "./agentic-cover";
import { BentoCover } from "./bento-cover";
import { EnffCover } from "./enff-cover";
import { LetteryCover } from "./lettery-cover";

const COVERS: Record<ProjectCover, () => React.JSX.Element> = {
  lettery: LetteryCover,
  enff: EnffCover,
  agentic: AgenticCover,
  bento: BentoCover,
};

export function Cover({ kind }: { kind: ProjectCover }) {
  const Component = COVERS[kind];
  return <Component />;
}
