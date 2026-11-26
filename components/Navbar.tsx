"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useCart } from "@/context/CartContext";

const categoryLinks = [
  { name: "Electronics", id: "6439d2d167d9aa4ca970649f" },
  { name: "Women's Fashion", id: "6439d58a0049ad0b52b9003f" },
  { name: "Men's Fashion", id: "6439d5b90049ad0b52b90048" },
  { name: "Beauty & Health", id: "6439d30b67d9aa4ca97064b1" },
];

export default function Navbar() {
  const { data: session } = useSession();
  const { cartCount, wishlist, resetCart } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function linkClass(path: string) {
    return pathname === path ? "text-green-600 font-semibold" : "hover:text-green-600";
  }

  function logout() {
    resetCart();
    signOut({ callbackUrl: "/login" });
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="hidden md:block border-b border-gray-100 text-sm text-gray-500">
        <div className="container-x flex justify-between py-2">
          <div className="flex gap-6">
            <span>
              <i className="fa-solid fa-truck text-green-600 me-2"></i>Free Shipping on Orders 500 EGP
            </span>
            <span>
              <i className="fa-solid fa-gift text-green-600 me-2"></i>New Arrivals Daily
            </span>
          </div>
          <div className="flex gap-6">
            <a href="tel:+18001234567" className="hover:text-green-600">
              <i className="fa-solid fa-phone me-2"></i>+1 (800) 123-4567
            </a>
            <a href="mailto:support@freshcart.com" className="hover:text-green-600">
              <i className="fa-regular fa-envelope me-2"></i>support@freshcart.com
            </a>
          </div>
        </div>
      </div>

      <nav className="container-x flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
          <i className="fa-solid fa-cart-shopping text-green-600"></i>
          <span>FreshCart</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8 text-gray-700">
          <li>
            <Link href="/" className={linkClass("/")}>Home</Link>
          </li>
          <li>
            <Link href="/products" className={linkClass("/products")}>Shop</Link>
          </li>
          <li className="relative group">
            <button className="hover:text-green-600 cursor-pointer">
              Categories <i className="fa-solid fa-chevron-down text-xs ms-1"></i>
            </button>
            <div className="absolute left-0 top-full pt-3 hidden group-hover:block">
              <div className="w-52 bg-white rounded-lg shadow-lg border border-gray-100 py-2">
                <Link href="/categories" className="block px-4 py-2 hover:bg-green-50 hover:text-green-600">
                  All Categories
                </Link>
                {categoryLinks.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products?category=${cat.id}`}
                    className="block px-4 py-2 hover:bg-green-50 hover:text-green-600"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </li>
          <li>
            <Link href="/brands" className={linkClass("/brands")}>Brands</Link>
          </li>
        </ul>

        <div className="flex items-center gap-5">
          <Link href="/wishlist" title="Wishlist" className="relative text-xl text-gray-600 hover:text-green-600">
            <i className="fa-regular fa-heart"></i>
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link href="/cart" title="Cart" className="relative text-xl text-gray-600 hover:text-green-600">
            <i className="fa-solid fa-cart-shopping"></i>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {session ? (
            <div className="relative group hidden lg:block">
              <button className="flex items-center gap-2 text-gray-700 hover:text-green-600 cursor-pointer">
                <i className="fa-regular fa-circle-user text-xl"></i>
                <span className="max-w-28 truncate">{session.user.name}</span>
              </button>
              <div className="absolute right-0 top-full pt-3 hidden group-hover:block">
                <div className="w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2">
                  <Link href="/profile" className="block px-4 py-2 hover:bg-green-50 hover:text-green-600">
                    <i className="fa-regular fa-user me-2"></i>My Profile
                  </Link>
                  <Link href="/allorders" className="block px-4 py-2 hover:bg-green-50 hover:text-green-600">
                    <i className="fa-solid fa-box me-2"></i>My Orders
                  </Link>
                  <button onClick={logout} className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 cursor-pointer">
                    <i className="fa-solid fa-right-from-bracket me-2"></i>Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="hidden lg:flex items-center gap-3">
              <Link href="/login" className="text-gray-700 hover:text-green-600">Sign In</Link>
              <Link href="/register" className="btn-green">Sign Up</Link>
            </div>
          )}

          <button onClick={() => setOpen(!open)} className="lg:hidden text-2xl text-gray-700 cursor-pointer">
            <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <ul className="container-x flex flex-col gap-1 py-4" onClick={() => setOpen(false)}>
            <li><Link href="/" className="block py-2">Home</Link></li>
            <li><Link href="/products" className="block py-2">Shop</Link></li>
            <li><Link href="/categories" className="block py-2">Categories</Link></li>
            <li><Link href="/brands" className="block py-2">Brands</Link></li>
            <li><Link href="/wishlist" className="block py-2">Wishlist</Link></li>
            <li><Link href="/cart" className="block py-2">Cart</Link></li>
            {session ? (
              <>
                <li><Link href="/profile" className="block py-2">My Profile</Link></li>
                <li><Link href="/allorders" className="block py-2">My Orders</Link></li>
                <li>
                  <button onClick={logout} className="py-2 text-red-500">Logout</button>
                </li>
              </>
            ) : (
              <li className="flex gap-3 pt-2">
                <Link href="/login" className="flex-1 text-center border border-green-600 text-green-600 rounded-lg py-2">
                  Sign In
                </Link>
                <Link href="/register" className="flex-1 text-center btn-green">Sign Up</Link>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
