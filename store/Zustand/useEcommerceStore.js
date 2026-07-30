import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useEcommerceStore = create(
    persist(
        (set) => ({
            wishlistItems: [],
            cartItems: [],
            compareItems: [],

            setWishlistItems: (payload) => set({ wishlistItems: payload }),
            setCartItems: (payload) => set({ cartItems: payload }),
            setCompareItems: (payload) => set({ compareItems: payload }),
        }),
        {
            name: 'ecommerce-storage',
            storage: createJSONStorage(() => localStorage),
            // compareItems intentionally excluded — only cart + wishlist persist
            partialize: (state) => ({
                cartItems: state.cartItems,
                wishlistItems: state.wishlistItems,
            }),
            skipHydration: true,
        }
    )
);
