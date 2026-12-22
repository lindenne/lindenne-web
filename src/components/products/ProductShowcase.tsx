import { Frame, FramePair, ProductFilm, Reveal } from "@/components/foundations";
import { PRODUCTS_COPY } from "@/content/products";
import type { Product } from "@/content/types";

interface ProductShowcaseProps {
  product: Product;
  isFilmFirst?: boolean;
}

/** The real app beside its carved object. */
export function ProductShowcase({
  product,
  isFilmFirst = true,
}: ProductShowcaseProps) {
  return (
    <FramePair
      isWideFirst={isFilmFirst}
      wide={
        <Reveal order={isFilmFirst ? 0 : 1}>
          <ProductFilm
            film={product.film}
            tone={product.photo.tone}
            playLabel={PRODUCTS_COPY.playFilm}
            pauseLabel={PRODUCTS_COPY.pauseFilm}
          />
        </Reveal>
      }
      narrow={
        <Reveal order={isFilmFirst ? 1 : 0}>
          <Frame
            photo={product.photo}
            sizes="(min-width: 87.5rem) 28rem, (min-width: 48rem) 33vw, 100vw"
            shape="fill"
          />
        </Reveal>
      }
    />
  );
}
