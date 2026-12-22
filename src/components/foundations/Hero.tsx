import type { ReactNode } from "react";
import { PAGE_WIDTH } from "./Layout";
import { Photo } from "./Photo";
import type { PhotoSource } from "./types";

interface HeroProps {
  title: ReactNode;
  lead: ReactNode;
  action: ReactNode;
  photo?: PhotoSource;
}

export function Hero({ title, lead, action, photo }: HeroProps) {
  return (
    <section className={`${PAGE_WIDTH} pt-32 md:pt-44`}>
      <div className="hero-enter flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          {title}

          {lead}
        </div>

        <div className="shrink-0">{action}</div>
      </div>

      {photo && (
        <div
          className={
            "hero-enter mt-9 aspect-[4/5] overflow-hidden rounded-frame [animation-delay:160ms] " +
            "sm:aspect-[4/3] md:mt-10 md:aspect-[2/1]"
          }
        >
          <Photo
            photo={photo}
            sizes="(min-width: 87.5rem) 84rem, (min-width: 48rem) 100vw, 220vw"
            isFirst
            className="hero-settle object-[92%_50%] md:object-center"
          />
        </div>
      )}
    </section>
  );
}
