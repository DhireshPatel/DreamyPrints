// Central product data. Add new products here — no UI component
// should ever hardcode product information.

const products = [
  {
    id: "1",
    slug: "customized-keychain",
    name: "Customized Keychain",
    price: 99,
    originalPrice: 149,
    category: "Keychains",
    campaign: "Raksha Bandhan",
    image: "/products/keychain-1.png",
    images: [
      "/products/keychain-1.png",
      "/products/keychain-2.png",
      "/products/keychain-3.png",
      "/products/keychain-4.png",
    ],
    description:
      "A personalized keychain made with your favorite photo or a short message. A small, everyday reminder of your bond.",
    features: [
      "Personalized with your photo or text",
      "Durable premium print",
      "Lightweight, everyday carry",
      "Perfect Raksha Bandhan gift",
    ],
    badge: "Bestseller",
    isNew: false,
  },
  {
    id: "2",
    slug: "customized-mug",
    name: "Customized Mug",
    price: 249,
    originalPrice: 349,
    category: "Mugs",
    campaign: "Raksha Bandhan",
    image: "/products/mug-1.png",
    images: [
      "/products/mug-1.png",
      "/products/mug-2.png",
      "/products/mug-3.png",
      "/products/mug-4.png",
    ],
    description:
      "Start every morning with a memory. A ceramic mug printed with the photo or message you choose.",
    features: [
      "High-quality ceramic mug",
      "Fade-resistant printing",
      "Microwave & dishwasher friendly",
      "Gift-ready packaging",
    ],
    badge: "Rakhi Special",
    isNew: false,
  },
  {
    id: "3",
    slug: "magic-mug",
    name: "Magic Mug",
    price: 349,
    originalPrice: 499,
    category: "Mugs",
    campaign: "Raksha Bandhan",
    image: "/products/magic-mug-1.png",
    images: [
      "/products/magic-mug-1.png",
      "/products/magic-mug-2.png",
      "/products/magic-mug-3.png",
      "/products/magic-mug-4.png",
    ],
    description:
      "A heat-sensitive mug that reveals your photo as it's filled with something warm. A little surprise, every time.",
    features: [
      "Colour-changing heat-reveal print",
      "Premium ceramic finish",
      "A memorable, playful gift",
      "Personalized with your photo",
    ],
    badge: "NEW",
    isNew: true,
  },
  {
    id: "4",
    slug: "customized-tshirt",
    name: "Customized T-Shirt",
    price: 449,
    originalPrice: 599,
    category: "T-Shirts",
    campaign: "Raksha Bandhan",
    image: "/products/tshirt-1.png",
    images: [
      "/products/tshirt-1.png",
      "/products/tshirt-2.png",
      "/products/tshirt-3.png",
      "/products/tshirt-4.png",
    ],
    description:
      "A soft cotton t-shirt printed with your design, photo, or an inside joke only the two of you understand.",
    features: [
      "100% cotton, comfortable fit",
      "Long-lasting print quality",
      "Available in multiple sizes",
      "Great for sibling twinning",
    ],
    badge: "Bestseller",
    isNew: false,
  },
  {
    id: "5",
    slug: "customized-photo-frame",
    name: "Customized Photo Frame",
    price: 299,
    originalPrice: 399,
    category: "Photo Frames",
    campaign: "Raksha Bandhan",
    image: "/products/frame-1.png",
    images: [
      "/products/frame-1.png",
      "/products/frame-2.png",
      "/products/frame-3.png",
      "/products/frame-4.png",
    ],
    description:
      "A timeless keepsake. Frame the memory that means the most and let it live on a shelf, not just a phone.",
    features: [
      "Sturdy premium frame",
      "High-resolution photo print",
      "Table-stand & wall-mount ready",
      "A gift that lasts",
    ],
    badge: "Rakhi Special",
    isNew: false,
  },
  {
    id: "6",
    slug: "customized-bottle",
    name: "Customized Bottle",
    price: 199,
    originalPrice: 279,
    category: "bottles",
    campaign: "Raksha Bandhan",
    image: "/products/bottle-1.png",
    images: [
      "/products/bottle-1.png",
      "/products/bottle-2.png",
      "/products/bottle-3.png",
      "/products/bottle-4.png",
    ],
    description:
      "A personalized drinking bottle, printed with a photo, name, or a message that makes it unmistakably theirs.",
    features: [
      "Sturdy bottle build",
      "Vivid, durable printing",
      "Dishwasher safe",
      "Simple, elegant gift",
    ],
    badge: "",
    isNew: false,
  },
  {
    id: "7",
    slug: "customized-pillow",
    name: "Customized Pillow",
    price: 399,
    originalPrice: 549,
    category: "Pillows",
    campaign: "Raksha Bandhan",
    image: "/products/pillow-1.png",
    images: [
      "/products/pillow-1.png",
      "/products/pillow-2.png",
      "/products/pillow-3.png",
      "/products/pillow-4.png",
    ],
    description:
      "A soft cushion printed with your favorite memory — for the room, the sofa, or a cozy corner they love.",
    features: [
      "Soft, huggable fabric",
      "Removable printed cover",
      "Personalized with photo or text",
      "A comforting, thoughtful gift",
    ],
    badge: "NEW",
    isNew: true,
  },
  {
    id: "8",
    slug: "rakhi-gift-combo",
    name: "Customized Rakhi Gift Combo",
    price: 599,
    originalPrice: 899,
    category: "Raksha Bandhan Combos",
    campaign: "Raksha Bandhan",
    image: "/products/rakhi-combo-1.png",
    images: [
      "/products/rakhi-combo-1.png",
      "/products/rakhi-combo-2.png",
      "/products/rakhi-combo-3.png",
      "/products/rakhi-combo-4.png",
    ],
    description:
      "Our signature Raksha Bandhan combo — a personalized rakhi, a photo keychain, and a handwritten-style card, all in one gift box.",
    features: [
      "Personalized rakhi thread",
      "Matching photo keychain",
      "Handwritten-style greeting card",
      "Elegant gift box packaging",
    ],
    badge: "BESTSELLER",
    isNew: false,
  },
  // {
  //   id: "9",
  //   slug: "Inner-Colour-Cup",
  //   name: "Customized Inner Colour Cup",
  //   price: 599,
  //   originalPrice: 899,
  //   category: "Mugs",
  //   campaign: "Raksha Bandhan",
  //   image: "/products/inner-color-mug-1.png",
  //   images: [
  //     "/products/inner-color-mug-1.png",
  //     "/products/inner-color-mug-1.png",
  //     "/products/inner-color-mug-1.png",
  //     "/products/inner-color-mug-1.png",
  //   ],
  //   description:
  //     "Our signature Raksha Bandhan combo — a personalized rakhi, a photo keychain, and a handwritten-style card, all in one gift box.",
  //   features: [
  //     "Personalized rakhi thread",
  //     "Matching photo keychain",
  //     "Handwritten-style greeting card",
  //     "Elegant gift box packaging",
  //   ],
  //   badge: "BESTSELLER",
  //   isNew: true,
  // },
  // {
  //   id: "10",
  //   slug: "rough-tshirt",
  //   name: "Customized Rough T-shirt",
  //   price: 599,
  //   originalPrice: 899,
  //   category: "Mugs",
  //   campaign: "Raksha Bandhan",
  //   image: "/products/rough-tshirt-1.png",
  //   images: [
  //     "/products/rough-tshirt-1.png",
  //     "/products/rough-tshirt-1.png",
  //     "/products/rough-tshirt-1.png",
  //     "/products/rough-tshirt-1.png",
  //   ],
  //   description:
  //     "Our signature Raksha Bandhan combo — a personalized rakhi, a photo keychain, and a handwritten-style card, all in one gift box.",
  //   features: [
  //     "Personalized rakhi thread",
  //     "Matching photo keychain",
  //     "Handwritten-style greeting card",
  //     "Elegant gift box packaging",
  //   ],
  //   badge: "BESTSELLER",
  //   isNew: true,
  // },
];

export default products;

export function getAllProducts() {
  return products;
}

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category) {
  if (!category || category === "All") return products;
  return products.filter((product) => product.category === category);
}

export const categories = [
  "All",
  "Keychains",
  "Mugs",
  "T-Shirts",
  "Photo Frames",
  "bottles",
  "Pillows",
  "Raksha Bandhan Combos",
];

export const categoryMeta = [
  { name: "Keychains", icon: "Key" },
  { name: "Mugs", icon: "Coffee" },
  { name: "T-Shirts", icon: "Shirt" },
  { name: "Photo Frames", icon: "Image" },
  { name: "bottles", icon: "Milk" },
  { name: "Pillows", icon: "Square" },
  { name: "Raksha Bandhan Combos", icon: "Gift" },
];
