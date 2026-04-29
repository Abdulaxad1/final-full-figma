import { useState } from "react";
import {
  about,
  benefits,
  brands,
  copyright,
  deal,
  footerGroups,
  headerTools,
  hero,
  navItems,
  payments,
  products,
  socials,
} from "../data/data.js";
import HeaderIcon from "../components/HeaderIcon";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import ProductImage from "../components/ProductImage";
import MiniList from "../components/MiniList";
import CollectionModal from "../components/CollectionModal";

function HomePage() {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [collectionModal, setCollectionModal] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeNav, setActiveNav] = useState(null);
  const [message, setMessage] = useState("");

  const showMessage = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 1800);
  };

  const addToCart = (product) => {
    setCart((current) => {
      if (current.some((item) => item.id === product.id)) {
        return current;
      }
      return [...current, product];
    });
    showMessage("Mahsulot savatga qo'shildi");
  };

  const buyProduct = (product) => {
    addToCart(product);
    showMessage("Buyurtma savatga qo'shildi");
  };

  const toggleFavorite = (product) => {
    setFavorites((current) => {
      if (current.some((item) => item.id === product.id)) {
        showMessage("Mahsulot sevimlilardan olindi");
        return current.filter((item) => item.id !== product.id);
      }
      showMessage("Mahsulot sevimlilarga qo'shildi");
      return [...current, product];
    });
  };

  const isFavorite = (product) =>
    favorites.some((item) => item.id === product.id);

  const activeNavItem = navItems.find((item) => item.label === activeNav);

  const categoryProducts = activeNavItem
    ? products.filter((product) => {
        if (activeNavItem.type) {
          return product.category === activeNavItem.type;
        }
        if (activeNavItem.filter === "sale") {
          return product.badge === "CHEGIRMA";
        }
        if (activeNavItem.filter === "installment") {
          return Boolean(product.monthly);
        }
        if (activeNavItem.filter === "books") {
          return product.category?.toLowerCase().includes("kitob");
        }
        return true;
      })
    : products;

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredProducts = normalizedSearch
    ? categoryProducts.filter((product) =>
        [product.name, product.brand, product.category, product.price]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(normalizedSearch)
          )
      )
    : categoryProducts;

  const openCollectionProduct = (product) => {
    setCollectionModal(null);
    setSelectedProduct(product);
  };

  return (
    <div className="app" id="top">
      <header className="site-header">
        <div className="header-main">
          <a className="brand" href="#top" aria-label="Asaxiy">
            <span className="brand-mark">A</span>
            <span>asaxiy</span>
          </a>
          <button className="departments" type="button">
            = Bo'limlar
          </button>
          <form
            className="search"
            onSubmit={(event) => {
              event.preventDefault();
              document
                .getElementById("products")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <input
              type="search"
              placeholder="Qidirish..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <button type="submit">Qidirish</button>
          </form>
          <nav className="header-tools" aria-label="Tezkor amallar">
            {headerTools.slice(0, 3).map((tool) => (
              <HeaderIcon
                key={tool.label}
                icon={tool.icon}
                label={tool.label}
              />
            ))}
            <HeaderIcon
              icon="+"
              label="Savatcha"
              count={cart.length}
              onClick={() => setCollectionModal("cart")}
            />
            <HeaderIcon
              icon="♡"
              label="Sevimlilar"
              count={favorites.length}
              onClick={() => setCollectionModal("favorites")}
            />
            {headerTools.slice(3).map((tool) => (
              <HeaderIcon
                key={`${tool.icon}-${tool.label}`}
                icon={tool.icon}
                label={tool.label}
              />
            ))}
          </nav>
        </div>
        <nav className="category-bar" aria-label="Kategoriyalar">
          {navItems.map((item, index) => (
            <button
              className={activeNav === item.label ? "active" : ""}
              type="button"
              key={item.label}
              onClick={() => {
                setActiveNav((current) =>
                  current === item.label ? null : item.label
                );
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {index === 0 && <span className="sale-icon">%</span>}
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-banner">
            <button
              className="slider-arrow left"
              type="button"
              aria-label="Oldingi"
            >
              &lt;
            </button>
            <div className="hero-copy">
              <p>{hero.title}</p>
              <span>{hero.offer}</span>
              <strong>{hero.price}</strong>
              <del>{hero.oldPrice}</del>
            </div>
            <ProductImage
              src={hero.image}
              fallback={hero.fallbackImage}
              alt={hero.imageAlt}
            />
            <div className="super-label">{hero.label}</div>
            <button
              className="slider-arrow right"
              type="button"
              aria-label="Keyingi"
            >
              &gt;
            </button>
          </div>
          <aside className="deal-card">
            <span className="discount">{deal.discount}</span>
            <div className="book-stack">
              {deal.books.map((book) => (
                <span key={book}>{book}</span>
              ))}
            </div>
            <h3>{deal.title}</h3>
            <div className="deal-price">
              <del>{deal.oldPrice}</del>
              <strong>{deal.price}</strong>
            </div>
            <p>{deal.monthly}</p>
            <div className="deal-stars">
              <span className="stars" aria-label="5 yulduz">
                {"*****".split("").map((symbol, index) => (
                  <span key={index} className="filled">
                    {symbol}
                  </span>
                ))}
              </span>
              <span>5</span>
            </div>
            <button type="button" onClick={() => buyProduct(products[0])}>
              Hoziroq xarid qilish
            </button>
          </aside>
        </section>
        <div className="dots">
          <span />
          <span />
          <span className="active" />
          <span />
          <span />
        </div>

        <section className="section-head" id="products">
          <h2>
            {normalizedSearch
              ? `Qidiruv: ${searchQuery}`
              : activeNav || "Ommabop tovarlar"}
          </h2>
          <a href="#products">{filteredProducts.length} ta mahsulot</a>
        </section>
        {filteredProducts.length === 0 ? (
          <section className="empty-search">
            <strong>Hech narsa topilmadi</strong>
            <p>Boshqa nom, brend yoki kategoriya bilan qidirib ko'ring.</p>
          </section>
        ) : (
          <section className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={isFavorite(product)}
                onAddToCart={addToCart}
                onBuy={buyProduct}
                onToggleFavorite={toggleFavorite}
                onOpen={setSelectedProduct}
              />
            ))}
          </section>
        )}

        <section className="lists-row">
          <div id="cart">
            <MiniList
              title={`Savatcha (${cart.length})`}
              products={cart}
              emptyText="Savat hozircha bo'sh"
            />
          </div>
          <div id="favorites">
            <MiniList
              title={`Sevimlilar (${favorites.length})`}
              products={favorites}
              emptyText="Sevimlilarda mahsulot yo'q"
            />
          </div>
        </section>

        <section className="section-head brands-head">
          <h2>Mashhur brendlar</h2>
          <a href="#brands">Barcha brendlar</a>
        </section>
        <section className="brand-strip" id="brands">
          {brands.map((brand) => (
            <article key={brand}>{brand}</article>
          ))}
        </section>

        <section className="about-card">
          <h2>{about.title}</h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {about.accordions.map((item) => (
            <button type="button" key={item}>
              {item} <span>v</span>
            </button>
          ))}
          <address>
            {about.address.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </address>
        </section>
      </main>

      <footer className="footer">
        <section className="benefits">
          {benefits.map((item) => (
            <article key={item.title}>
              <span>{item.icon}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </section>
        <section className="footer-links">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              {group.links?.map((link) => (
                <a key={link}>{link}</a>
              ))}
              {group.buttons?.map((button) => (
                <button key={button}>{button}</button>
              ))}
            </div>
          ))}
        </section>
        <section className="payment-social">
          <div>
            <h3>To'lov turlari</h3>
            <div className="payments">
              {payments.map((payment) => (
                <span key={payment}>{payment}</span>
              ))}
            </div>
          </div>
          <div>
            <h3>Biz ijtimoiy tarmoqlarda</h3>
            <div className="socials">
              {socials.map((social) => (
                <span key={social}>{social}</span>
              ))}
            </div>
          </div>
        </section>
        <p className="copyright">{copyright}</p>
      </footer>

      <div className="support-pop">
        Qo'llab-quvvatlash xizmati
        <br />
        Tanlashda qiynalyapsizmi?
      </div>
      <a className="to-top" href="#top" aria-label="Yuqoriga">
        ^
      </a>
      <button className="chat" type="button" aria-label="Chat">
        ?
      </button>
      {message && <div className="toast">{message}</div>}
      <ProductModal
        product={selectedProduct}
        isFavorite={selectedProduct ? isFavorite(selectedProduct) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
        onBuy={buyProduct}
        onToggleFavorite={toggleFavorite}
      />
      {collectionModal === "cart" && (
        <CollectionModal
          title="Savatcha"
          products={cart}
          emptyText="Savat hozircha bo'sh"
          totalText={`${cart.length} ta mahsulot`}
          onClose={() => setCollectionModal(null)}
          onOpenProduct={openCollectionProduct}
        />
      )}
      {collectionModal === "favorites" && (
        <CollectionModal
          title="Sevimlilar"
          products={favorites}
          emptyText="Sevimlilar ro'yxati bo'sh"
          totalText={`${favorites.length} ta mahsulot`}
          onClose={() => setCollectionModal(null)}
          onOpenProduct={openCollectionProduct}
        />
      )}
    </div>
  );
}

export default HomePage;
