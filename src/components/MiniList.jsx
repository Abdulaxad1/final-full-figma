import ProductImage from "./ProductImage";

function MiniList({ title, products, emptyText }) {
  return (
    <section className="mini-list">
      <h2>{title}</h2>
      {products.length === 0 ? (
        <p>{emptyText}</p>
      ) : (
        <div className="mini-items">
          {products.map((product) => (
            <article key={product.id}>
              <ProductImage
                src={product.image}
                fallback={product.fallbackImage}
                alt={product.name}
              />
              <div>
                <h3>{product.name}</h3>
                <strong>{product.price}</strong>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default MiniList;
