import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const collectionMap = {
  "unisex-tees": {
    title: "Unisex Tees",
    description: "Telugu meme tees, movie dialogue tees, cricket tees, and everyday streetwear.",
    filter: (product) =>
      product.category === "T-Shirt" ||
      product.collection === "Unisex Tees"
  },

  "oversized-tees": {
    title: "Oversized Tees",
    description: "Relaxed oversized Telugu streetwear fits built for comfort and attitude.",
    filter: (product) =>
      product.category === "Oversized T-Shirt" ||
      product.collection === "Oversized Tees" ||
      product.collection === "Oversized"
  },

  hoodies: {
    title: "Hoodies",
    description: "Hoodie versions of Telugu slogans, movie references, and streetwear graphics.",
    filter: (product) =>
      product.category === "Hoodie" ||
      product.collection === "Hoodies"
  },

  cricket: {
    title: "Cricket",
    description: "Cricket-inspired Telugu streetwear for match-day fans.",
    filter: (product) =>
      product.collection === "Cricket" ||
      product.category === "Cricket T-Shirt" ||
      product.category === "Cricket Hoodie" ||
      product.tags?.includes("cricket")
  },

  "telugu-minimals": {
    title: "Telugu Minimals",
    description: "Clean Telugu typography and minimal cream/red streetwear.",
    filter: (product) =>
      product.collection === "Telugu Minimals" ||
      product.tags?.includes("telugu-minimal")
  },

  "movie-dialogues": {
    title: "Movie Dialogues",
    description: "Tollywood dialogue merch for the ones who quote movies like scripture.",
    filter: (product) =>
      product.collection === "Movie Dialogues" ||
      product.tags?.includes("movie-dialogue")
  },

  accessories: {
    title: "Accessories",
    description: "Phone cases, masks, and small Telugu merch accessories.",
    filter: (product) =>
      product.category === "Accessory" ||
      product.collection === "Accessories"
  },

  "best-sellers": {
    title: "Best Sellers",
    description: "The drops loved most by the Monkey Army.",
    filter: (product) =>
      product.collection === "Best Sellers" ||
      product.badge === "Best Seller"
  },

  "new-arrivals": {
    title: "New Arrivals",
    description: "Fresh Telugu streetwear drops for the mad ones.",
    filter: (product) =>
      product.collection === "New Arrivals" ||
      product.badge === "New"
  }
};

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

export default function CollectionPage() {
  const { collectionSlug } = useParams();
  const [sortBy, setSortBy] = useState("featured");

  const collection = collectionMap[collectionSlug];

  const collectionProducts = useMemo(() => {
    if (!collection) return products;

    const filtered = products.filter(collection.filter);

    // demo fallback so pages are never blank
    return filtered.length ? filtered : products.slice(0, 8);
  }, [collectionSlug]);

  const visibleProducts = useMemo(() => {
    return sortProducts(collectionProducts, sortBy);
  }, [collectionProducts, sortBy]);

  if (!collection) {
    return (
      <>
        <main className="collection-page">
          <section className="collection-hero">
            <p className="eyebrow">COLLECTION NOT FOUND</p>
            <h1>Oops, this collection is missing.</h1>
            <p>Go back to the shop and explore the madness.</p>
            <Link to="/shop" className="btn btn-red">Back to Shop</Link>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <main className="collection-page">
        <section className="collection-hero">
          <p className="eyebrow" style={{ color: '#E30613', fontWeight: 800, letterSpacing: '0.05em', marginBottom: '12px' }}>SHOP COLLECTION</p>
          <h1 style={{ color: '#A8000C', fontWeight: 950 }}>{collection.title}</h1>
          <p style={{ color: '#8A6F66', fontSize: '1.2rem', marginBottom: '8px' }}>{collection.description}</p>
          <p style={{ color: '#E30613', fontWeight: 600 }}>{visibleProducts.length} products</p>
        </section>

        <section className="collection-toolbar">
          <div className="collection-toolbar-inner">
            <Link to="/shop" className="back-shop-link" style={{ color: '#2A0707', fontWeight: 700, textDecoration: 'none' }}>← Back to Shop</Link>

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
