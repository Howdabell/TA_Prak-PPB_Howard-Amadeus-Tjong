export interface Shoe {
    id: string;
    name: string;
    brand: string;
    imageUrl: string;
    rating: number;
    reviewCount: number;
    price: string;
    category: ShoeCategory;
    description?: string;
    releaseYear?: number;
}

export type ShoeCategory = 'High-Top' | 'Mid-Top' | 'Low-Top';

export interface Performance {
    traction: number;
    cushioning: number;
    support: number;
    durability: number;
}

export interface Review {
    id: string;
    userId: string;
    userName: string;
    userAvatar: string;
    shoeId: string;
    shoeName: string;
    rating: number;
    content: string;
    performance: Performance;
    likes: number;
    comments: number;
    createdAt: Date;
    playStyle?: string;
    position?: string;
}

export interface User {
    id: string;
    username: string;
    email: string;
    avatar: string;
    bio?: string;
    reviewCount: number;
    likesReceived: number;
    collectionCount: number;
}

export type RootStackParamList = {
    '(tabs)': undefined;
    'shoe/[id]': { id: string };
};

export type TabParamList = {
    index: undefined;
    explore: undefined;
    'add-review': undefined;
    trending: undefined;
    profile: undefined;
};