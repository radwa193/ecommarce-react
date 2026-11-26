"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types";
import Rating from "./Rating";

export default function ProductDetails({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const images = product.images.length > 0 ? product.images : [product.imageCover];
  const [mainImage, setMainImage] = useState(images[0]);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const inWishlist = wishlist.includes(product._id);
  const finalPrice = product.priceAfterDiscount || product.price;

  async function handleAdd() {
    setAdding(true);
    await addToCart(product._id, quantity);
    setAdding(false);
  }

  return (
    <div className="grid md:grid-cols-2 gap-10">
      <div>
        <div className="relative w-full h-[450px] border border-gray-100 rounded-xl mb-4">
          <Image src={mainImage} alt={product.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain p-4" />
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar">
          {images.map((img) => (
            <button
              key={img}
              onClick={() => setMainImage(img)}
              className={`relative w-20 h-20 shrink-0 border-2 rounded-lg cursor-pointer ${
                mainImage === img ? "border-green-600" : "border-gray-100"
              }`}
            >
              <Image src={img} alt={product.title} fill sizes="80px" className="object-contain p-1" />
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex gap-2 mb-3">
          <span className="bg-green-50 text-green-700 text-xs px-3 py-1 rounded-full">{product.category.name}</span>
          <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">{product.brand?.name}</span>
        </div>
        <h1 className="text-3xl font-bold mb-3">{product.title}</h1>
        <div className="flex items-center gap-2 mb-4">
          <Rating value={product.ratingsAverage} />
          <span className="text-sm text-gray-500">
            {product.ratingsAverage} ({product.ratingsQuantity} reviews)
          </span>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl font-bold text-green-600">{finalPrice} EGP</span>
          {product.priceAfterDiscount && (
            <span className="text-lg text-gray-400 line-through">{product.price} EGP</span>
          )}
        </div>

        <p className="text-sm mb-4">
          {product.quantity > 0 ? (
            <span className="text-green-600"><i className="fa-solid fa-circle-check me-1"></i>In Stock</span>
          ) : (
            <span className="text-red-500"><i className="fa-solid fa-circle-xmark me-1"></i>Out of Stock</span>
          )}
        </p>

        <p className="text-gray-600 leading-7 mb-6">{product.description}</p>

        <div className="flex items-center gap-4 mb-6">
          <span className="font-medium">Quantity:</span>
          <div className="flex items-center border border-gray-200 rounded-lg">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 hover:bg-gray-50 cursor-pointer"
            >
              <i className="fa-solid fa-minus"></i>
            </button>
            <span className="w-12 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
              className="w-10 h-10 hover:bg-gray-50 cursor-pointer"
            >
              <i className="fa-solid fa-plus"></i>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4 mb-6">
          <span className="text-gray-600">Total Price:</span>
          <span className="text-xl font-bold text-green-600">{finalPrice * quantity} EGP</span>
        </div>

        <div className="flex gap-3">
          <button onClick={handleAdd} disabled={adding} className="btn-green flex-1 py-3">
            {adding ? (
              <i className="fa-solid fa-spinner fa-spin"></i>
            ) : (
              <>
                <i className="fa-solid fa-cart-shopping me-2"></i>Add to Cart
              </>
            )}
          </button>
          <button
            onClick={() => toggleWishlist(product._id)}
            className="w-14 border border-gray-200 rounded-lg hover:border-red-400 cursor-pointer"
          >
            <i className={inWishlist ? "fa-solid fa-heart text-red-500" : "fa-regular fa-heart"}></i>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-8 text-center text-sm">
          <div className="border border-gray-100 rounded-lg p-3">
            <i className="fa-solid fa-truck text-green-600 text-xl mb-1"></i>
            <p>Free Delivery</p>
          </div>
          <div className="border border-gray-100 rounded-lg p-3">
            <i className="fa-solid fa-rotate-left text-green-600 text-xl mb-1"></i>
            <p>14 Days Return</p>
          </div>
          <div className="border border-gray-100 rounded-lg p-3">
            <i className="fa-solid fa-shield-halved text-green-600 text-xl mb-1"></i>
            <p>Secure Payment</p>
          </div>
        </div>
      </div>
    </div>
  );
}
