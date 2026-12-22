import {
  Copy,
  NameTitle,
  Reveal,
  RuledColumn,
  ThreeColumns,
  type HeadingLevel,
} from "@/components/foundations";
import type { TitledText } from "@/content/types";

interface FactColumnsProps {
  facts: readonly TitledText[];
  /** Use h2 when no section title comes before the facts. */
  headingLevel?: HeadingLevel;
}

export function FactColumns({ facts, headingLevel = "h3" }: FactColumnsProps) {
  return (
    <ThreeColumns>
      {facts.map((fact, index) => (
        <RuledColumn key={fact.title}>
          <Reveal order={index % 3}>
            <NameTitle as={headingLevel}>{fact.title}</NameTitle>

            <Copy>{fact.description}</Copy>
          </Reveal>
        </RuledColumn>
      ))}
    </ThreeColumns>
  );
}
