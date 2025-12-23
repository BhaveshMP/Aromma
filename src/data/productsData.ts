// Spice product data
export interface Product {
    id: string;
    name: string;
    description: string;
    icon: string;
    category: 'best-seller' | 'daily-use' | 'premium';
    image?: string; // Placeholder for future images
}

export const products: Product[] = [
    // Best Sellers
    { id: 'kashmiri-chilli', name: 'Kashmiri Chilli', description: 'Vibrant red color with mild heat and rich aroma', icon: '🌶️', category: 'best-seller' },
    { id: 'turmeric', name: 'Turmeric', description: 'Golden root with warm, earthy healing power', icon: '🌕', category: 'best-seller' },
    { id: 'garam-masala', name: 'Garam Masala', description: 'Aromatic blend of finest Indian spices', icon: '✨', category: 'best-seller' },
    { id: 'cumin-seed', name: 'Cumin Seed', description: 'Earthy, warm seeds essential to Indian cuisine', icon: '🫘', category: 'best-seller' },
    { id: 'coriander', name: 'Coriander', description: 'Citrusy seeds with warm, nutty undertones', icon: '🌿', category: 'best-seller' },

    // Daily Use
    { id: 'black-pepper', name: 'Black Pepper', description: 'King of spices with bold, pungent warmth', icon: '⚫', category: 'daily-use' },
    { id: 'white-pepper', name: 'White Pepper', description: 'Refined heat with sharp, clean spiciness', icon: '⚪', category: 'daily-use' },
    { id: 'bay-leaf', name: 'Bay Leaf', description: 'Fragrant leaves that infuse subtle herbal depth', icon: '🍃', category: 'daily-use' },
    { id: 'fennel-seed', name: 'Fennel Seed', description: 'Sweet anise flavor with digestive benefits', icon: '🌱', category: 'daily-use' },
    { id: 'byadgi-chilli', name: 'Byadgi Chilli', description: 'Deep color, low heat, signature Karnataka spice', icon: '🌶️', category: 'daily-use' },
    { id: 'natural-oil', name: 'Natural Oil', description: 'Cold-pressed oils preserving pure essence', icon: '💧', category: 'daily-use' },

    // Premium
    { id: 'cinnamon', name: 'Cinnamon', description: 'Sweet, warm bark from Ceylon with delicate layers', icon: '🪵', category: 'premium' },
    { id: 'green-cardamom', name: 'Green Cardamom', description: 'Queen of spices with floral, sweet notes', icon: '💚', category: 'premium' },
    { id: 'black-cardamom', name: 'Black Cardamom', description: 'Smoky, bold pods with intense earthy warmth', icon: '🫛', category: 'premium' },
    { id: 'clove', name: 'Clove', description: 'Aromatic flower buds with warm, sweet intensity', icon: '🌸', category: 'premium' },
    { id: 'star-anise', name: 'Star Anise', description: 'Star-shaped pods with sweet licorice essence', icon: '⭐', category: 'premium' },
    { id: 'stone-flower', name: 'Stone Flower', description: 'Rare lichen with unique earthy, musky notes', icon: '🪨', category: 'premium' },
    { id: 'nagkesar', name: 'Nagkesar', description: 'Precious flower stamens with subtle fragrance', icon: '🌼', category: 'premium' },
    { id: 'poppy-seeds', name: 'Poppy Seeds', description: 'Nutty seeds adding texture and richness', icon: '🔘', category: 'premium' },
];

// Helper functions to filter products
export const getBestSellers = () => products.filter(p => p.category === 'best-seller');
export const getDailyUse = () => products.filter(p => p.category === 'daily-use');
export const getPremium = () => products.filter(p => p.category === 'premium');
export const getTopProducts = () => products.slice(0, 6); // For carousel
