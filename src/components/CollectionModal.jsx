import ProductImage from "./ProductImage";

function CollectionModal({
  title,
  products,
  emptyText,
  totalText,
  onClose,
  onOpenProduct,
}) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="collection-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="collection-head">
          <div>
            <span>{totalText}</span>
            <h2>{title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Yopish">
            x
          </button>
        </div>
        {products.length === 0 ? (
          <div className="collection-empty">
            <strong>{emptyText}</strong>
            <p>Mahsulot tanlanganda bu yerda ro'yxat bo'lib ko'rinadi.</p>
          </div>
        ) : (
          <div className="collection-list">
            {products.map((product) => (
              <article key={product.id}>
                <ProductImage
                  src={product.image}
                  fallback={product.fallbackImage}
                  alt={product.name}
                />
                <div>
                  <h3>{product.name}</h3>
                  <span>{product.brand || product.category}</span>
                  <strong>{product.price}</strong>
                </div>
                <button type="button" onClick={() => onOpenProduct(product)}>
                  Ko'rish
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default CollectionModal;
