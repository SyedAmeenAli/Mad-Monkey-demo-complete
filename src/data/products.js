const rawImage = (number) => `/products/raw/colour%201%20(${number}).jpg`;

const imageSets = [
  [rawImage(44), rawImage(39), rawImage(25), rawImage(34)],
  [rawImage(4), rawImage(8), rawImage(30), rawImage(15)],
  [rawImage(9), rawImage(6), rawImage(22), rawImage(33)],
  [rawImage(5), rawImage(1), rawImage(24), rawImage(32)],
  [rawImage(11), rawImage(12), rawImage(26), rawImage(35)],
  [rawImage(17), rawImage(20), rawImage(14), rawImage(38)],
  [rawImage(16), rawImage(7), rawImage(23), rawImage(33)],
  [rawImage(42), rawImage(40), rawImage(27), rawImage(37)],
  [rawImage(41), rawImage(40), rawImage(28), rawImage(36)],
  [rawImage(19), rawImage(19), rawImage(29), rawImage(29)],
  [rawImage(18), rawImage(21), rawImage(30), rawImage(33)],
  [rawImage(3), rawImage(2), rawImage(25), rawImage(34)]
];

const baseProducts = [
  {
    id: 1,
    slug: "na-saav-nen-sasta-t-shirt",
    name: "Na Saav Nen Sasta T-Shirt",
    category: "T-Shirt",
    collection: "Best Sellers",
    price: 599,
    oldPrice: 699,
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 2,
    slug: "boss-chiru-hoodie",
    name: "Boss-Chiru Hoodie",
    category: "Hoodie",
    collection: "Hoodies",
    price: 999,
    oldPrice: 1299,
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 3,
    slug: "cricket-fan-tshirt",
    name: "Cricket Fan T-Shirt",
    category: "Cricket T-Shirt",
    collection: "Cricket",
    tags: ["cricket"],
    price: 599,
    oldPrice: 699,
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 4,
    slug: "telugu-typography-case",
    name: "Telugu Typography Case",
    category: "Accessory",
    collection: "Accessories",
    price: 399,
    oldPrice: 599,
    sizes: ["One Size"]
  },
  {
    id: 5,
    slug: "telugu-minimal-tshirt",
    name: "Telugu Minimal T-Shirt",
    category: "T-Shirt",
    collection: "Telugu Minimals",
    price: 599,
    oldPrice: 699,
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 6,
    slug: "movie-dialogue-tee",
    name: "Movie Dialogue Tee",
    category: "T-Shirt",
    collection: "Movie Dialogues",
    price: 599,
    oldPrice: 699,
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 7,
    slug: "oversized-attitude-tee",
    name: "Oversized Attitude Tee",
    category: "Oversized T-Shirt",
    collection: "Oversized Tees",
    price: 799,
    oldPrice: 999,
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 8,
    slug: "new-arrival-drop",
    name: "New Arrival Drop",
    category: "T-Shirt",
    collection: "New Arrivals",
    badge: "New",
    price: 699,
    oldPrice: 899,
    sizes: ["S", "M", "L", "XL", "XXL"]
  }
];

export const products = baseProducts.map((product, index) => {
  const images = imageSets[index % imageSets.length];
  return {
    ...product,
    image: images[0],
    images: images
  };
});

let finalProducts = products;
if (typeof window !== 'undefined') {
  try {
    const raw = localStorage.getItem('madMonkeyProducts');
    if (raw) {
      finalProducts = JSON.parse(raw);
    }
  } catch(e) {
    console.warn('localStorage restricted in products.js');
  }
}

export default finalProducts;