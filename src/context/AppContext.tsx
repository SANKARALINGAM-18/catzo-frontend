import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { User, Product, CartItem, Order } from '../types';

interface AppState {
  user: User | null;
  products: Product[];
  cart: CartItem[];
  orders: Order[];
}

type AppAction =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'UPDATE_STOCK'; payload: { id: string; stock: number } };

const initialState: AppState = {
  user: null,
  products: [
    // Cat Products
    {
      id: '1',
      name: 'Premium Cat Food - Royal Canin',
      category: 'food',
      price: 1899,
      image: 'https://images.pexels.com/photos/1458925/pexels-photo-1458925.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'High-quality dry cat food for adult cats with balanced nutrition',
      stock: 50,
      deliveryDays: 2
    },
    {
      id: '2',
      name: 'Persian Kitten',
      category: 'cats',
      price: 25000,
      image: 'https://images.pexels.com/photos/617278/pexels-photo-617278.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Beautiful Persian kitten, well-trained and healthy',
      age: '3 months',
      stock: 3,
      deliveryDays: 1
    },
    {
      id: '3',
      name: 'British Shorthair Cat',
      category: 'cats',
      price: 35000,
      image: 'https://images.pexels.com/photos/104827/cat-pet-animal-domestic-104827.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Gentle and calm British Shorthair, perfect family companion',
      age: '6 months',
      stock: 2,
      deliveryDays: 1
    },
    // Bird Products
    {
      id: '4',
      name: 'Love Birds Pair',
      category: 'birds',
      price: 3500,
      image: 'https://images.pexels.com/photos/1661179/pexels-photo-1661179.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Beautiful pair of love birds, very social and colorful',
      age: '1 year',
      stock: 8,
      deliveryDays: 2
    },
    {
      id: '5',
      name: 'Canary Bird',
      category: 'birds',
      price: 2500,
      image: 'https://images.pexels.com/photos/1661179/pexels-photo-1661179.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Bright yellow canary with beautiful singing voice',
      age: '8 months',
      stock: 12,
      deliveryDays: 2
    },
    {
      id: '6',
      name: 'Premium Bird Cage - Large',
      category: 'accessories',
      price: 4500,
      image: 'https://images.pexels.com/photos/7210754/pexels-photo-7210754.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Spacious bird cage with multiple perches and feeding stations',
      stock: 15,
      deliveryDays: 3
    },
    // Fish Products
    {
      id: '7',
      name: 'Goldfish',
      category: 'fish',
      price: 150,
      image: 'https://images.pexels.com/photos/1335971/pexels-photo-1335971.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Beautiful golden fish, easy to care for beginners',
      age: '6 months',
      stock: 25,
      deliveryDays: 1
    },
    {
      id: '8',
      name: 'Betta Fish',
      category: 'fish',
      price: 250,
      image: 'https://images.pexels.com/photos/1335971/pexels-photo-1335971.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Colorful Betta fish with flowing fins, perfect for small aquariums',
      age: '4 months',
      stock: 18,
      deliveryDays: 1
    },
    {
      id: '9',
      name: 'Fish Tank - 50L Complete Set',
      category: 'accessories',
      price: 8500,
      image: 'https://images.pexels.com/photos/1374295/pexels-photo-1374295.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Complete aquarium set with filter, heater, and LED lights',
      stock: 8,
      deliveryDays: 3
    },
    {
      id: '10',
      name: 'Fish Food Premium',
      category: 'food',
      price: 450,
      image: 'https://images.pexels.com/photos/1458925/pexels-photo-1458925.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'High-quality fish flakes for tropical and goldfish',
      stock: 40,
      deliveryDays: 2
    },
    // Additional Accessories
    {
      id: '11',
      name: 'Aquarium Stones - Decorative',
      category: 'accessories',
      price: 299,
      image: 'https://images.pexels.com/photos/1374295/pexels-photo-1374295.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Colorful decorative stones for fish tanks',
      stock: 30,
      deliveryDays: 2
    },
    {
      id: '12',
      name: 'Fish Tank Decor - Castle',
      category: 'accessories',
      price: 650,
      image: 'https://images.pexels.com/photos/1374295/pexels-photo-1374295.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Beautiful castle decoration for aquariums',
      stock: 20,
      deliveryDays: 2
    },
    {
      id: '13',
      name: 'Pet Toy - Interactive Ball',
      category: 'accessories',
      price: 399,
      image: 'https://images.pexels.com/photos/1404819/pexels-photo-1404819.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Interactive toy ball for cats and small dogs',
      stock: 25,
      deliveryDays: 1
    },
    {
      id: '14',
      name: 'Automatic Pet Feeder',
      category: 'accessories',
      price: 2500,
      image: 'https://images.pexels.com/photos/6568461/pexels-photo-6568461.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Programmable automatic feeder for pets',
      stock: 12,
      deliveryDays: 3
    },
    {
      id: '15',
      name: 'Pet Leash - Adjustable',
      category: 'accessories',
      price: 599,
      image: 'https://images.pexels.com/photos/551628/pexels-photo-551628.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Strong and comfortable adjustable pet leash',
      stock: 35,
      deliveryDays: 1
    },
    {
      id: '16',
      name: 'Bird Cage - Medium Size',
      category: 'accessories',
      price: 2800,
      image: 'https://images.pexels.com/photos/7210754/pexels-photo-7210754.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Medium-sized bird cage perfect for small birds',
      stock: 18,
      deliveryDays: 2
    }
  ],
  cart: [],
  orders: []
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload };
    case 'LOGOUT':
      return { ...state, user: null, cart: [] };
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }]
      };
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload],
        cart: []
      };
    case 'UPDATE_STOCK':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id
            ? { ...product, stock: action.payload.stock }
            : product
        )
      };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};