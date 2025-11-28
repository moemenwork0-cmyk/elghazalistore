import React, { createContext, useContext, useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";

interface CartItem {
  productId: number;
  quantity: number;
  productName: string;
  price: number;
  image?: string;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  addItem: (productId: number, productName: string, price: number, quantity: number, image?: string) => Promise<void>;
  removeItem: (productId: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const getCartItems = trpc.cart.getItems.useQuery(undefined, {
    enabled: false,
  });

  const addItemMutation = trpc.cart.addItem.useMutation();
  const removeItemMutation = trpc.cart.removeItem.useMutation();
  const updateItemMutation = trpc.cart.updateItem.useMutation();
  const clearCartMutation = trpc.cart.clear.useMutation();

  useEffect(() => {
    const fetchCart = async () => {
      setIsLoading(true);
      try {
        const cartItems = await getCartItems.refetch();
        if (cartItems.data) {
          const itemsWithDetails = cartItems.data.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            productName: "",
            price: 0,
            image: undefined,
          }));
          setItems(itemsWithDetails);
        }
      } catch (error) {
        console.error("Failed to fetch cart:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCart();
  }, [getCartItems]);

  const addItem = async (
    productId: number,
    productName: string,
    price: number,
    quantity: number,
    image?: string
  ) => {
    try {
      await addItemMutation.mutateAsync({ productId, quantity });
      setItems((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [...prev, { productId, quantity, productName, price, image }];
      });
    } catch (error) {
      console.error("Failed to add item to cart:", error);
    }
  };

  const removeItem = async (productId: number) => {
    try {
      await removeItemMutation.mutateAsync({ productId });
      setItems((prev) => prev.filter((item) => item.productId !== productId));
    } catch (error) {
      console.error("Failed to remove item from cart:", error);
    }
  };

  const updateQuantity = async (productId: number, quantity: number) => {
    if (quantity <= 0) {
      await removeItem(productId);
      return;
    }

    try {
      await updateItemMutation.mutateAsync({ productId, quantity });
      setItems((prev) =>
        prev.map((item) => (item.productId === productId ? { ...item, quantity } : item))
      );
    } catch (error) {
      console.error("Failed to update item quantity:", error);
    }
  };

  const clearCart = async () => {
    try {
      await clearCartMutation.mutateAsync();
      setItems([]);
    } catch (error) {
      console.error("Failed to clear cart:", error);
    }
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, totalItems, addItem, removeItem, updateQuantity, clearCart, isLoading }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
