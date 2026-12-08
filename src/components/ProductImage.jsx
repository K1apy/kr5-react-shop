import { asset } from "../utils/productUtils";
export default function ProductImage({
  product,
  className = "product-card__image",
  eager = false,
  sizes = "(min-width: 1152px) 280px, (min-width: 640px) 45vw, 95vw",
}) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={[480, 960, 1440]
          .map(
            (width) =>
              `${asset(`images/${product.image}-${width}.webp`)} ${width}w`,
          )
          .join(", ")}
        sizes={sizes}
      />
      <img
        className={className}
        src={asset(`images/${product.image}.svg`)}
        alt={product.alt}
        width="600"
        height="500"
        loading={eager ? "eager" : "lazy"}
      />
    </picture>
  );
}
