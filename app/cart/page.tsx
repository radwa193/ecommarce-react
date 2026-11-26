"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import Loading from "@/components/Loading";

export default function CartPage() {
  const { cart, cartCount, token, getCart, updateCount, removeItem, clearCart } = useCart();
  const [loaded, setLoaded] = useState(false);
  const [busyId, setBusyId] = useState("");

  useEffect(() => {
    if (token) {
      getCart().then(() => setLoaded(true));
    }
  }, [token, getCart]);

  async function changeCount(productId: string, count: number) {
    setBusyId(productId);
    await updateCount(productId, count);
    setBusyId("");
  }

  async function remove(productId: string) {
    setBusyId(productId);
    await removeItem(productId);
    setBusyId("");
  }

  if (!loaded) return <Loading />;

  if (!cart || cart.products.length === 0) {
    return (
      <div className="container-x py-20 text-center">
        <div className="w-24 h-24 mx-auto rounded-full bg-green-50 text-green-600 flex items-center justify-center text-4xl mb-6">
          <i className="fa-solid fa-cart-shopping"></i>
        </div>
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-gray-500 mb-6">Looks like you haven&apos;t added anything to your cart yet.</p>
        <Link href="/products" className="btn-green">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Shopping Cart <span className="text-gray-400 text-lg font-normal">({cartCount} items)</span>
        </h1>
        <button onClick={clearCart} className="text-red-500 hover:underline cursor-pointer">
          <i className="fa-regular fa-trash-can me-1"></i>Clear Cart
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.products.map((item) => (
            <div key={item._id} className="flex gap-4 items-center border border-gray-100 rounded-xl p-4">
              <Link href={`/products/${item.product._id}`} className="relative w-24 h-24 shrink-0">
                <Image src={item.product.imageCover} alt={item.product.title} fill sizes="96px" className="object-contain" />
              </Link>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-green-600">{item.product.category?.name}</p>
                <h3 className="font-semibold line-clamp-1">{item.product.title}</h3>
                <p className="text-green-600 font-bold mt-1">{item.price} EGP</p>
                <button
                  onClick={() => remove(item.product._id)}
                  disabled={busyId === item.product._id}
                  className="text-sm text-red-500 mt-2 hover:underline cursor-pointer"
                >
                  <i className="fa-regular fa-trash-can me-1"></i>Remove
                </button>
              </div>
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button
                  onClick={() => changeCount(item.product._id, item.count - 1)}
                  disabled={busyId === item.product._id}
                  className="w-9 h-9 hover:bg-gray-50 cursor-pointer"
                >
                  <i className="fa-solid fa-minus text-xs"></i>
                </button>
                <span className="w-10 text-center">
                  {busyId === item.product._id ? <i className="fa-solid fa-spinner fa-spin text-xs"></i> : item.count}
                </span>
                <button
                  onClick={() => changeCount(item.product._id, item.count + 1)}
                  disabled={busyId === item.product._id}
                  className="w-9 h-9 hover:bg-gray-50 cursor-pointer"
                >
                  <i className="fa-solid fa-plus text-xs"></i>
                </button>
              </div>
              <p className="hidden md:block w-28 text-right font-bold">{item.price * item.count} EGP</p>
            </div>
          ))}
        </div>

        <div className="border border-gray-100 rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="flex justify-between mb-2 text-gray-600">
            <span>Subtotal</span>
            <span>{cart.totalCartPrice} EGP</span>
          </div>
          <div className="flex justify-between mb-4 text-gray-600">
            <span>Shipping</span>
            <span className="text-green-600">Free</span>
          </div>
          <div className="flex justify-between border-t border-gray-100 pt-4 mb-6 text-lg font-bold">
            <span>Total</span>
            <span className="text-green-600">{cart.totalCartPrice} EGP</span>
          </div>
          <Link href="/checkout" className="btn-green block text-center py-3">
            Proceed to Checkout <i className="fa-solid fa-arrow-right ms-1"></i>
          </Link>
          <Link href="/products" className="block text-center text-green-600 mt-4 hover:underline">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
