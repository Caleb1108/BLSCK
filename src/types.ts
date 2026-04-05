export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  category: 'hoodies' | 'tees' | 'accessories';
  sizes?: string[];
  stock: number;
  reviews: Review[];
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem extends Product {
  selectedSize?: string;
  quantity: number;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'ESSENTIAL HOODIE',
    price: 85,
    description: 'Premium heavyweight cotton. Designed for comfort and confidence. Features a relaxed fit and dropped shoulders.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513789172139-c1f25c0bc128?q=80&w=1000&auto=format&fit=crop',
    ],
    category: 'hoodies',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 5,
    reviews: [
      { id: 'r1', user: 'Alex M.', rating: 5, comment: 'Best hoodie I own. The weight is perfect.', date: '2024-03-15' }
    ]
  },
  {
    id: '2',
    name: 'BLSCK LOGO TEE',
    price: 45,
    description: '100% organic cotton. Minimalist design with high-density screen print. A staple for any streetwear wardrobe.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop',
    ],
    category: 'tees',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 12,
    reviews: [
      { id: 'r2', user: 'Jordan T.', rating: 4, comment: 'Great fit, very clean look.', date: '2024-03-10' }
    ]
  },
  {
    id: '3',
    name: 'OVERSIZED CARGO HOODIE',
    price: 95,
    description: 'Technical streetwear at its finest. Multi-pocket design with premium hardware.',
    images: [
      'https://images.unsplash.com/photo-1578932750294-f50024257352?q=80&w=1000&auto=format&fit=crop',
    ],
    category: 'hoodies',
    sizes: ['M', 'L', 'XL'],
    stock: 3,
    reviews: []
  },
  {
    id: '4',
    name: 'MINIMALIST BEANIE',
    price: 30,
    description: 'Soft knit wool blend. One size fits all. Subtle BLSCK branding.',
    images: [
      'https://images.unsplash.com/photo-1576871337622-98d48d43c95c?q=80&w=1000&auto=format&fit=crop',
    ],
    category: 'accessories',
    stock: 20,
    reviews: []
  },
  {
    id: '5',
    name: 'SIGNATURE BOMBER',
    price: 150,
    description: 'Water-resistant nylon shell with premium insulation. The ultimate layering piece.',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
    ],
    category: 'hoodies',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 2,
    reviews: []
  },
  {
    id: '6',
    name: 'GRAPHIC TEE V1',
    price: 50,
    description: 'Bold graphic print on premium cotton. Limited edition drop.',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
    ],
    category: 'tees',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 8,
    reviews: []
  }
];
