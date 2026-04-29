import ProductImage from "./ProductImage";
import Stars from "./Stars";

function ProductCard({
  product,
  isFavorite,
  onAddToCart,
  onBuy,
  onToggleFavorite,
  onOpen,
}) {
  const openProduct = () => onOpen(product);

  return (
    <article className="product-card">
      <button className="product-open" type="button" onClick={openProduct}>
        Batafsil
      </button>
      <div
        className="product-top"
        onClick={openProduct}
        role="button"
        tabIndex="0"
      >
        <span className={`badge ${product.dark ? "dark" : ""}`}>
          {product.badge}
        </span>
        {product.ribbon && <span className="ribbon">{product.ribbon}</span>}
        <button
          className={`small-action heart ${isFavorite ? "active" : ""}`}
          type="button"
          aria-label="Sevimlilarga qo'shish"
          onClick={(event) => {
            event.stopPropagation();
            onToggleFavorite(product);
          }}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
        <button
          className="small-action compare"
          type="button"
          aria-label="Taqqoslash"
        >
          =
        </button>
        <ProductImage
          src={product.image}
          fallback={product.fallbackImage}
          alt={product.name}
        />
      </div>
      <div
        className="product-body"
        onClick={openProduct}
        role="button"
        tabIndex="0"
      >
        <h3>{product.name}</h3>
        <div className="rating-row">
          <Stars count={product.stars} />
          <span>{product.reviews}</span>
        </div>
        {product.oldPrice && <del>{product.oldPrice}</del>}
        <strong>{product.price}</strong>
        <p>{product.monthly}</p>
      </div>
      <div className="product-actions">
        <button type="button" onClick={() => onBuy(product)}>
          Hoziroq xarid qilish
        </button>
        <button
          className="cart-button"
          type="button"
          aria-label="Savatga qo'shish"
          onClick={() => onAddToCart(product)}
        >
          +
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
