import React from 'react';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import ShopByMadness from '../components/ShopByMadness';
import ProductGrid from '../components/ProductGrid';
import BrandNumbers from '../components/BrandNumbers';
import EditorialSection from '../components/EditorialSection';
import BrandStatement from '../components/BrandStatement';
import Reviews from '../components/Reviews';
import { products } from '../data/products';

export default function Home() {
  const bestSellers = products.filter(p => p.category === 'Best Sellers' || p.category === 'T-Shirts').slice(0, 4);
  const newDrops = products.slice(0, 8);

  return (
    <main className="home-page">
      <Hero />
      <Marquee />
      <ShopByMadness />
      <BrandStatement text="Not just merch. Identity." bg="#FAF6EE" />
      <ProductGrid 
        title="BEST SELLERS" 
        subtitle="The fits that sold out last week."
        productsList={bestSellers.length > 0 ? bestSellers : products.slice(0, 4)} 
        viewAllLink="/collections/best-sellers" 
      />
      <BrandNumbers />
      <ProductGrid 
        title="NEW DROPS" 
        subtitle="Fresh Telugu streetwear built for the culture."
        productsList={newDrops} 
        viewAllLink="/collections/new-arrivals" 
      />
      <EditorialSection />
      <BrandStatement text="Designed in Telugu. Worn everywhere." bg="#F2EDE4" />
      <Reviews />
    </main>
  );
}
