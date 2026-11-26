import Image from "next/image";
import Link from "next/link";
import { getCategories } from "@/lib/api";
import { Category } from "@/types";

export const revalidate = 3600;

export default async function CategoriesPage() {
  const categories: Category[] = await getCategories();

  return (
    <div className="container-x py-10">
      <div className="bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl p-8 mb-8">
        <h1 className="text-3xl font-bold">All Categories</h1>
        <p className="opacity-90 mt-1">Browse our wide range of product categories</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {categories.map((category) => (
          <Link
            key={category._id}
            href={`/categories/${category._id}`}
            className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition"
          >
            <div className="relative w-full h-56 overflow-hidden">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 768px) 50vw, 20vw"
                className="object-cover group-hover:scale-105 transition"
              />
            </div>
            <div className="p-4 text-center">
              <h3 className="font-semibold group-hover:text-green-600">{category.name}</h3>
              <p className="text-sm text-gray-500 mt-1">
                View Subcategories <i className="fa-solid fa-arrow-right text-xs"></i>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
