import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      
      addToCart: (account) => {
        const items = get().items;
        const existingItem = items.find(item => item.id === account.id);
        
        if (existingItem) {
          // Already in cart
          return false;
        }
        
        set({ items: [...items, { ...account, quantity: 1 }] });
        return true;
      },
      
      removeFromCart: (id) => {
        set({ items: get().items.filter(item => item.id !== id) });
      },
      
      clearCart: () => {
        set({ items: [] });
      },
      
      getTotal: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },
      
      getItemCount: () => {
        return get().items.length;
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);

export default useCartStore;
