"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "Fresh Products Delivered to your Door",
    text: "Get 20% off your first order",
    button: "Shop Now",
    color: "from-green-600 to-green-400",
  },
  {
    title: "Premium Quality Guaranteed",
    text: "Fresh from farm to your table",
    button: "Shop Now",
    color: "from-emerald-600 to-teal-400",
  },
  {
    title: "Fast & Free Delivery",
    text: "Same day delivery available",
    button: "Order Now",
    color: "from-lime-600 to-green-500",
  },
];

export default function HomeSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section className="container-x mt-6">
      <div
        className={`relative rounded-2xl bg-gradient-to-r ${slide.color} text-white overflow-hidden h-80 md:h-96 flex items-center`}
      >
        <i className="fa-solid fa-basket-shopping absolute right-16 bottom-8 text-[180px] opacity-20 hidden md:block"></i>
        <div className="px-14 md:px-20 max-w-xl">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">{slide.title}</h1>
          <p className="text-lg mb-6 opacity-90">{slide.text}</p>
          <Link
            href="/products"
            className="inline-block bg-white text-green-700 font-semibold px-6 py-3 rounded-lg hover:bg-green-50"
          >
            {slide.button}
          </Link>
        </div>

        <button
          onClick={() =>
            setCurrent((current - 1 + slides.length) % slides.length)
          }
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/30 hover:bg-white/50 cursor-pointer"
        >
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button
          onClick={() => setCurrent((current + 1) % slides.length)}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/30 hover:bg-white/50 cursor-pointer"
        >
          <i className="fa-solid fa-chevron-right"></i>
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((item, index) => (
            <button
              key={item.title}
              onClick={() => setCurrent(index)}
              className={`h-2 rounded-full cursor-pointer ${index === current ? "w-8 bg-white" : "w-2 bg-white/50"}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}
