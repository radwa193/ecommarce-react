"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import Loading from "@/components/Loading";
import { API } from "@/lib/api";
import { Product } from "@/types";

export default function WishlistPage() {
  const { token, addToCart, toggleWishlist } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!token) return;
    fetch(`${API}/wishlist`, { headers: { token } })
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.data || []);
        setLoaded(true);
      });
  }, [token]);

  async function remove(productId: string) {
    await toggleWishlist(productId);
    setProducts(products.filter((product) => product._id !== productId));
  }

  async function moveToCart(productId: string) {
    await addToCart(productId);
    await remove(productId);
  }

  if (!loaded) return <Loading />;

  if (products.length === 0) {
    return (
      <div className="container-x py-20 text-center">
        <div className="w-24 h-24 mx-auto rounded-full bg-red-50 text-red-500 flex items-center justify-center text-4xl mb-6">
          <i className="fa-regular fa-heart"></i>
        </div>
        <h1 className="text-2xl font-bold mb-2">Your wishlist is empty</h1>
        <p className="text-gray-500 mb-6">Browse products and save your favorites here.</p>
        <Link href="/products" className="btn-green">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <h1 className="text-3xl font-bold mb-6">
        My Wishlist <span className="text-gray-400 text-lg font-normal">({products.length} items)</span>
      </h1>

      <div className="space-y-4">
        {products.map((product) => (
          <div key={product._id} className="flex flex-col sm:flex-row gap-4 sm:items-center border border-gray-100 rounded-xl p-4">
            <Link href={`/products/${product._id}`} className="relative w-24 h-24 shrink-0">
              <Image src={product.imageCover} alt={product.title} fill sizes="96px" className="object-contain" />
            </Link>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-green-600">{product.category?.name}</p>
              <h3 className="font-semibold line-clamp-1">{product.title}</h3>
              <p className="text-green-600 font-bold mt-1">{product.priceAfterDiscount || product.price} EGP</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => moveToCart(product._id)} className="btn-green">
                <i className="fa-solid fa-cart-shopping me-2"></i>Add to Cart
              </button>
              <button
                onClick={() => remove(product._id)}
                className="w-11 border border-gray-200 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
              >
                <i className="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
