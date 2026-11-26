"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Category } from "@/types";

export default function CategorySlider({ categories }: { categories: Category[] }) {
  const sliderRef = useRef<HTMLDivElement>(null);

  function scroll(amount: number) {
    sliderRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <button
        onClick={() => scroll(-300)}
        className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow hover:text-green-600 cursor-pointer"
      >
        <i className="fa-solid fa-chevron-left"></i>
      </button>
      <div ref={sliderRef} className="flex gap-4 overflow-x-auto no-scrollbar">
        {categories.map((category) => (
          <Link
            key={category._id}
            href={`/categories/${category._id}`}
            className="min-w-40 bg-white border border-gray-100 rounded-xl p-4 text-center hover:shadow-md hover:border-green-200 transition"
          >
            <div className="relative w-24 h-24 mx-auto mb-3 rounded-full overflow-hidden bg-gray-50">
              <Image src={category.image} alt={category.name} fill sizes="96px" className="object-cover" />
            </div>
            <h3 className="font-medium text-gray-700">{category.name}</h3>
          </Link>
        ))}
      </div>
      <button
        onClick={() => scroll(300)}
        className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow hover:text-green-600 cursor-pointer"
      >
        <i className="fa-solid fa-chevron-right"></i>
      </button>
    </div>
  );
}
