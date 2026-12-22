import { Band, Copy, DividedPair, Reveal, Statement } from "@/components/foundations";
import { HOME_COPY } from "@/content/home";

export function StudioStatement() {
  return (
    <Band id="studio">
      <Reveal>
        <DividedPair
          start={<Statement>{HOME_COPY.statement}</Statement>}
          end={<Copy>{HOME_COPY.introduction}</Copy>}
        />
      </Reveal>
    </Band>
  );
}
