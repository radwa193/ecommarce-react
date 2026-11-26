"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types";
import Rating from "./Rating";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const [adding, setAdding] = useState(false);
  const inWishlist = wishlist.includes(product._id);
  const discount = product.priceAfterDiscount
    ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)
    : 0;

  async function handleAdd() {
    setAdding(true);
    await addToCart(product._id);
    setAdding(false);
  }

  return (
    <div className="relative bg-white border border-gray-100 rounded-xl p-3 hover:shadow-lg transition">
      {discount > 0 && (
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
          -{discount}%
        </span>
      )}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
        <button
          onClick={() => toggleWishlist(product._id)}
          className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center hover:text-red-500 cursor-pointer"
        >
          <i className={inWishlist ? "fa-solid fa-heart text-red-500" : "fa-regular fa-heart"}></i>
        </button>
        <Link
          href={`/products/${product._id}`}
          className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center hover:text-green-600"
        >
          <i className="fa-regular fa-eye"></i>
        </Link>
      </div>

      <Link href={`/products/${product._id}`}>
        <div className="relative w-full h-56 mb-3">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-contain"
          />
        </div>
        <p className="text-xs text-green-600 mb-1">{product.category?.name}</p>
        <h3 className="font-semibold text-gray-800 line-clamp-1 mb-2">{product.title}</h3>
      </Link>

      <div className="flex items-center gap-1 mb-3">
        <Rating value={product.ratingsAverage} />
        <span className="text-xs text-gray-500">
          {product.ratingsAverage} ({product.ratingsQuantity})
        </span>
      </div>

      <div className="flex items-center justify-between">
        <div>
          {product.priceAfterDiscount ? (
            <>
              <span className="font-bold text-green-600">{product.priceAfterDiscount} EGP</span>
              <span className="text-xs text-gray-400 line-through ms-2">{product.price} EGP</span>
            </>
          ) : (
            <span className="font-bold text-gray-800">{product.price} EGP</span>
          )}
        </div>
        <button
          onClick={handleAdd}
          disabled={adding}
          className="w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center hover:bg-green-700 cursor-pointer disabled:opacity-60"
        >
          <i className={adding ? "fa-solid fa-spinner fa-spin" : "fa-solid fa-plus"}></i>
        </button>
      </div>
    </div>
  );
}
