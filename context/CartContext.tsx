"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { API } from "@/lib/api";
import { Cart } from "@/types";

type CartContextType = {
  cart: Cart | null;
  cartCount: number;
  wishlist: string[];
  token: string;
  getCart: () => Promise<void>;
  addToCart: (productId: string, count?: number) => Promise<void>;
  updateCount: (productId: string, count: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  resetCart: () => void;
  toggleWishlist: (productId: string) => Promise<void>;
};

const CartContext = createContext<CartContextType>({} as CartContextType);

export function CartProvider({ children }: { children: ReactNode }) {
  const { data: session } = useSession();
  const router = useRouter();
  const token = session?.token || "";
  const [cart, setCart] = useState<Cart | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const getCart = useCallback(async () => {
    if (!token) return;
    const res = await fetch(`${API}/cart`, { headers: { token } });
    const data = await res.json();
    if (data.status === "success") {
      setCart(data.data);
      setCartCount(data.numOfCartItems);
    } else {
      setCart(null);
      setCartCount(0);
    }
  }, [token]);

  useEffect(() => {
    if (!token) return;
    fetch(`${API}/cart`, { headers: { token } })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setCart(data.data);
          setCartCount(data.numOfCartItems);
        }
      });
    fetch(`${API}/wishlist`, { headers: { token } })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setWishlist(data.data.map((item: { _id: string }) => item._id));
        }
      });
  }, [token]);

  function needLogin() {
    if (!token) {
      toast.error("Please login first");
      router.push("/login");
      return true;
    }
    return false;
  }

  async function addToCart(productId: string, count = 1) {
    if (needLogin()) return;
    const res = await fetch(`${API}/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json", token },
      body: JSON.stringify({ productId }),
    });
    const data = await res.json();
    if (data.status === "success") {
      if (count > 1) {
        await updateCount(productId, count);
      } else {
        setCart(data.data);
        setCartCount(data.numOfCartItems);
      }
      toast.success("Product added to cart");
    } else {
      toast.error(data.message || "Something went wrong");
    }
  }

  async function updateCount(productId: string, count: number) {
    if (count < 1) {
      await removeItem(productId);
      return;
    }
    const res = await fetch(`${API}/cart/${productId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", token },
      body: JSON.stringify({ count }),
    });
    const data = await res.json();
    if (data.status === "success") {
      setCart(data.data);
      setCartCount(data.numOfCartItems);
    } else {
      toast.error(data.message || "Something went wrong");
    }
  }

  async function removeItem(productId: string) {
    const res = await fetch(`${API}/cart/${productId}`, {
      method: "DELETE",
      headers: { token },
    });
    const data = await res.json();
    if (data.status === "success") {
      setCart(data.data);
      setCartCount(data.numOfCartItems);
      toast.success("Product removed from cart");
    }
  }

  async function clearCart() {
    const res = await fetch(`${API}/cart`, {
      method: "DELETE",
      headers: { token },
    });
    const data = await res.json();
    if (data.message === "success") {
      resetCart();
      toast.success("Cart cleared");
    }
  }

  function resetCart() {
    setCart(null);
    setCartCount(0);
  }

  async function toggleWishlist(productId: string) {
    if (needLogin()) return;
    const inWishlist = wishlist.includes(productId);
    const res = await fetch(inWishlist ? `${API}/wishlist/${productId}` : `${API}/wishlist`, {
      method: inWishlist ? "DELETE" : "POST",
      headers: { "Content-Type": "application/json", token },
      body: inWishlist ? undefined : JSON.stringify({ productId }),
    });
    const data = await res.json();
    if (data.status === "success") {
      setWishlist(data.data);
      toast.success(inWishlist ? "Removed from wishlist" : "Added to wishlist");
    } else {
      toast.error(data.message || "Something went wrong");
    }
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        wishlist,
        token,
        getCart,
        addToCart,
        updateCount,
        removeItem,
        clearCart,
        resetCart,
        toggleWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
