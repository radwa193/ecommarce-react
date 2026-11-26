import Link from "next/link";

const features = [
  { icon: "fa-truck", title: "Free Shipping", text: "On orders over 500 EGP" },
  { icon: "fa-rotate-left", title: "Easy Returns", text: "14-day return policy" },
  { icon: "fa-shield-halved", title: "Secure Payment", text: "100% secure checkout" },
  { icon: "fa-headset", title: "24/7 Support", text: "Dedicated support team" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-16">
      <div className="bg-green-50 text-gray-700">
        <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-6 py-8">
          {features.map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="w-12 h-12 shrink-0 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                <i className={`fa-solid ${item.icon}`}></i>
              </div>
              <div>
                <h4 className="font-semibold">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-x grid grid-cols-2 md:grid-cols-5 gap-8 py-12">
        <div className="col-span-2">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-white mb-4">
            <i className="fa-solid fa-cart-shopping text-green-500"></i>
            FreshCart
          </Link>
          <p className="text-sm leading-6 mb-4">
            FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you
            the best brands at competitive prices with a seamless shopping experience.
          </p>
          <p className="text-sm mb-2"><i className="fa-solid fa-phone me-2 text-green-500"></i>+1 (800) 123-4567</p>
          <p className="text-sm mb-2"><i className="fa-regular fa-envelope me-2 text-green-500"></i>support@freshcart.com</p>
          <p className="text-sm mb-4"><i className="fa-solid fa-location-dot me-2 text-green-500"></i>123 Commerce Street, New York, NY 10001</p>
          <div className="flex gap-3">
            {["fa-facebook-f", "fa-x-twitter", "fa-instagram", "fa-youtube"].map((icon) => (
              <a key={icon} href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 hover:text-white">
                <i className={`fa-brands ${icon}`}></i>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/products" className="hover:text-green-500">All Products</Link></li>
            <li><Link href="/categories" className="hover:text-green-500">Categories</Link></li>
            <li><Link href="/brands" className="hover:text-green-500">Brands</Link></li>
            <li><Link href="/products?category=6439d2d167d9aa4ca970649f" className="hover:text-green-500">Electronics</Link></li>
            <li><Link href="/products?category=6439d5b90049ad0b52b90048" className="hover:text-green-500">Men&apos;s Fashion</Link></li>
            <li><Link href="/products?category=6439d58a0049ad0b52b9003f" className="hover:text-green-500">Women&apos;s Fashion</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Account</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/profile" className="hover:text-green-500">My Account</Link></li>
            <li><Link href="/allorders" className="hover:text-green-500">Order History</Link></li>
            <li><Link href="/wishlist" className="hover:text-green-500">Wishlist</Link></li>
            <li><Link href="/cart" className="hover:text-green-500">Shopping Cart</Link></li>
            <li><Link href="/login" className="hover:text-green-500">Sign In</Link></li>
            <li><Link href="/register" className="hover:text-green-500">Create Account</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-green-500">Contact Us</a></li>
            <li><a href="#" className="hover:text-green-500">Help Center</a></li>
            <li><a href="#" className="hover:text-green-500">Shipping Info</a></li>
            <li><a href="#" className="hover:text-green-500">Returns &amp; Refunds</a></li>
            <li><a href="#" className="hover:text-green-500">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container-x flex flex-col md:flex-row justify-between items-center gap-3 py-5 text-sm">
          <p>© 2026 FreshCart. All rights reserved.</p>
          <div className="flex gap-4 text-2xl">
            <i className="fa-brands fa-cc-visa"></i>
            <i className="fa-brands fa-cc-mastercard"></i>
            <i className="fa-brands fa-cc-paypal"></i>
          </div>
        </div>
      </div>
    </footer>
  );
}
