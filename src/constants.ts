export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  category: 'Burgers' | 'Pizza' | 'Sides' | 'Drinks' | 'Desserts';
  image: string;
  isBestSeller?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'b1',
    name: 'BBS Signature Burger',
    price: '$12.99',
    description: 'Double beef patty, secret BBS sauce, cheddar, caramelized onions, and fresh lettuce.',
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
    isBestSeller: true,
  },
  {
    id: 'b2',
    name: 'Spicy Zinger',
    price: '$10.99',
    description: 'Crispy fried chicken breast, spicy mayo, jalapeños, and crunchy slaw.',
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'p1',
    name: 'Truffle Mushroom Pizza',
    price: '$16.99',
    description: 'White base, mozzarella, portobello mushrooms, and truffle oil drizzle.',
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
    isBestSeller: true,
  },
  {
    id: 'p2',
    name: 'BBQ Chicken Feast',
    price: '$15.99',
    description: 'Smoky BBQ sauce, grilled chicken, red onions, and bell peppers.',
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 's1',
    name: 'Loaded BBS Fries',
    price: '$6.99',
    description: 'Crispy fries topped with melted cheese, bacon bits, and spring onions.',
    category: 'Sides',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'd1',
    name: 'Classic Chocolate Shake',
    price: '$5.50',
    description: 'Rich Belgian chocolate blended with creamy vanilla ice cream.',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'des1',
    name: 'Warm Choco Lava Cake',
    price: '$7.50',
    description: 'Molten chocolate center, served with a scoop of Madagascar vanilla bean ice cream.',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62adda51?q=80&w=800&auto=format&fit=crop',
  }
];

export const REVIEWS = [
  {
    id: 1,
    name: 'Sarah Johnson',
    rating: 5,
    comment: 'The best burger I have had in age! The BBS sauce is truly addictive.',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    id: 2,
    name: 'Michael Chen',
    rating: 5,
    comment: 'Super fast delivery and the pizza was still steaming hot. 5 stars!',
    avatar: 'https://i.pravatar.cc/150?u=michael',
  },
  {
    id: 3,
    name: 'Emma Davis',
    rating: 4,
    comment: 'Great value for money. The loaded fries are a must-try.',
    avatar: 'https://i.pravatar.cc/150?u=emma',
  },
];
