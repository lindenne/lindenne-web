import type { ReactNode } from "react";
import { PAGE_WIDTH } from "./Layout";
import type { ChildrenProps } from "./types";

interface FooterBandProps extends ChildrenProps {
  id: string;
  wordmark: string;
  navigation: ReactNode;
  note: ReactNode;
}

export function FooterBand({
  id,
  wordmark,
  navigation,
  note,
  children,
}: FooterBandProps) {
  return (
    <footer id={id} data-band="blossom" className="bg-blossom text-primary">
      <div className={`${PAGE_WIDTH} pt-18 pb-8 lg:pt-28`}>
        {children}

        <div
          className={
            "mt-16 flex flex-col gap-8 border-t border-primary/20 pt-6 lg:mt-28 " +
            "md:flex-row md:items-end md:justify-between"
          }
        >
          <p
            aria-hidden="true"
            className={
              "order-last -ml-[0.09em] font-display text-[4.5rem]/[0.9] tracking-[-0.03em] " +
              "md:order-none lg:text-[7.5rem]/[0.9]"
            }
          >
            {wordmark}
          </p>

          <div className="flex flex-col gap-1 md:items-end">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-7">
              {navigation}
            </nav>

            {note}
          </div>
        </div>
      </div>
    </footer>
  );
}
