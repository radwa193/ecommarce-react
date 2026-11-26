import Link from "next/link";
import HomeSlider from "@/components/HomeSlider";
import CategorySlider from "@/components/CategorySlider";
import ProductCard from "@/components/ProductCard";
import { getCategories, getProducts } from "@/lib/api";
import { Product } from "@/types";

const features = [
  { icon: "fa-truck", title: "Free Shipping", text: "On orders over 500 EGP" },
  { icon: "fa-shield-halved", title: "Secure Payment", text: "100% secure transactions" },
  { icon: "fa-rotate-left", title: "Easy Returns", text: "14-day return policy" },
  { icon: "fa-headset", title: "24/7 Support", text: "Dedicated support team" },
];

export const revalidate = 3600;

export default async function Home() {
  const categories = await getCategories();
  const productsData = await getProducts("limit=40");
  const products: Product[] = productsData.data;

  return (
    <>
      <HomeSlider />

      <section className="container-x grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {features.map((item) => (
          <div key={item.title} className="flex items-center gap-3 border border-gray-100 rounded-xl p-4">
            <div className="w-12 h-12 shrink-0 rounded-full bg-green-50 text-green-600 flex items-center justify-center text-lg">
              <i className={`fa-solid ${item.icon}`}></i>
            </div>
            <div>
              <h4 className="font-semibold">{item.title}</h4>
              <p className="text-sm text-gray-500">{item.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="container-x mt-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            Shop By <span className="text-green-600">Category</span>
          </h2>
          <Link href="/categories" className="text-green-600 hover:underline">
            View All Categories <i className="fa-solid fa-arrow-right ms-1"></i>
          </Link>
        </div>
        <CategorySlider categories={categories} />
      </section>

      <section className="container-x grid md:grid-cols-2 gap-6 mt-12">
        <div className="rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 text-white p-8">
          <span className="text-sm opacity-90">Deal of the Day</span>
          <h3 className="text-2xl font-bold my-2">Fresh Organic Fruits</h3>
          <p className="opacity-90 mb-4">Get up to 40% off on selected organic fruits</p>
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-white text-green-700 font-bold px-3 py-1 rounded">40% OFF</span>
            <span className="text-sm">Use code: <b>ORGANIC40</b></span>
          </div>
          <Link href="/products" className="inline-block bg-white text-green-700 font-semibold px-5 py-2 rounded-lg">
            Shop Now <i className="fa-solid fa-arrow-right ms-1"></i>
          </Link>
        </div>
        <div className="rounded-2xl bg-gradient-to-r from-orange-500 to-amber-400 text-white p-8">
          <span className="text-sm opacity-90">New Arrivals</span>
          <h3 className="text-2xl font-bold my-2">Exotic Vegetables</h3>
          <p className="opacity-90 mb-4">Discover our latest collection of premium vegetables</p>
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-white text-orange-600 font-bold px-3 py-1 rounded">25% OFF</span>
            <span className="text-sm">Use code: <b>FRESH25</b></span>
          </div>
          <Link href="/products" className="inline-block bg-white text-orange-600 font-semibold px-5 py-2 rounded-lg">
            Explore Now <i className="fa-solid fa-arrow-right ms-1"></i>
          </Link>
        </div>
      </section>

      <section className="container-x mt-12">
        <h2 className="text-2xl font-bold mb-6">
          Featured <span className="text-green-600">Products</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      <section className="container-x mt-16">
        <div className="rounded-2xl bg-green-50 p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-green-600 font-semibold text-sm">50,000+ subscribers</span>
            <h2 className="text-3xl font-bold my-3">Get the Freshest Updates Delivered Free</h2>
            <ul className="text-gray-600 space-y-2">
              <li><i className="fa-solid fa-check text-green-600 me-2"></i>Fresh Picks Weekly</li>
              <li><i className="fa-solid fa-check text-green-600 me-2"></i>Free Delivery Codes</li>
              <li><i className="fa-solid fa-check text-green-600 me-2"></i>Members-Only Deals</li>
            </ul>
          </div>
          <div>
            <div className="flex gap-2">
              <input type="email" placeholder="Enter your email" className="input bg-white" />
              <button className="btn-green">Subscribe</button>
            </div>
            <p className="text-sm text-gray-500 mt-2">Unsubscribe anytime. No spam, ever.</p>
          </div>
        </div>
      </section>
    </>
  );
}
