import ProductImage from "./ProductImage";
import Stars from "./Stars";

function ProductModal({
  product,
  isFavorite,
  onClose,
  onAddToCart,
  onBuy,
  onToggleFavorite,
}) {
  if (!product) {
    return null;
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <article
        className="product-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          type="button"
          onClick={onClose}
          aria-label="Yopish"
        >
          x
        </button>
        <div className="modal-image">
          <ProductImage
            src={product.image}
            fallback={product.fallbackImage}
            alt={product.name}
          />
        </div>
        <div className="modal-info">
          <span className="modal-category">{product.category}</span>
          <h2>{product.name}</h2>
          <div className="rating-row">
            <Stars count={product.stars} />
            <span>{product.reviews}</span>
          </div>
          {product.oldPrice && <del>{product.oldPrice}</del>}
          <strong>{product.price}</strong>
          <p>{product.monthly}</p>
          <span>Brend: {product.brand || "Asaxiy"}</span>
          <div className="modal-actions">
            <button type="button" onClick={() => onBuy(product)}>
              Hoziroq xarid qilish
            </button>
            <button type="button" onClick={() => onAddToCart(product)}>
              Savatga qo'shish
            </button>
            <button
              className={isFavorite ? "favorite-active" : ""}
              type="button"
              onClick={() => onToggleFavorite(product)}
            >
              {isFavorite ? "Sevimlilardan olish" : "Sevimlilarga qo'shish"}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

export default ProductModal;
