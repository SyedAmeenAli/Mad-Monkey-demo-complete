import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { products } from "../data/products.js";

function sortProducts(productList, sortBy) {
  const sorted = [...productList];

  if (sortBy === "price-low-high") {
    sorted.sort((a, b) => Number(a.price) - Number(b.price));
  }

  if (sortBy === "price-high-low") {
    sorted.sort((a, b) => Number(b.price) - Number(a.price));
  }

  if (sortBy === "newest") {
    sorted.sort((a, b) => Number(b.id) - Number(a.id));
  }

  if (sortBy === "best-sellers") {
    sorted.sort((a, b) => {
      const aBest = a.collection === "Best Sellers" || a.badge === "Best Seller";
      const bBest = b.collection === "Best Sellers" || b.badge === "Best Seller";
      return Number(bBest) - Number(aBest);
    });
  }

  return sorted;
}

export default function Shop() {
  const [sortBy, setSortBy] = useState("featured");

  const visibleProducts = useMemo(() => {
    return sortProducts(products, sortBy);
  }, [sortBy]);

  return (
    <>
      <main className="shop-page">
        <section className="collection-hero">
          <p className="eyebrow" style={{ color: '#E30613', fontWeight: 800, letterSpacing: '0.05em', marginBottom: '12px' }}>SHOP THE MADNESS</p>
          <h1 style={{ color: '#A8000C', fontWeight: 950 }}>Shop</h1>
          <p style={{ color: '#8A6F66', fontSize: '1.2rem', marginBottom: '8px' }}>Every Telugu quote, cricket obsession, movie dialogue, and local slang turned into wearable streetwear.</p>
        </section>

        <section className="collection-toolbar">
          <div className="collection-toolbar-inner">
            <span style={{ color: '#2A0707', fontWeight: 700 }}>{visibleProducts.length} products</span>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="sort-select"
            >
              <option value="featured">Featured</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="newest">Newest</option>
              <option value="best-sellers">Best Sellers</option>
            </select>
          </div>
        </section>

        <section className="collection-products-section">
          <div className="collection-products-inner">
            <div className="products-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
