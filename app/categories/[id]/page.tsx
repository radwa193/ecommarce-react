import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getCategory, getProducts, getSubCategories } from "@/lib/api";
import { Category, Product, SubCategory } from "@/types";

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category: Category = await getCategory(id);
  const subCategories: SubCategory[] = await getSubCategories(id);
  const productsData = await getProducts(`category[in]=${id}`);
  const products: Product[] = productsData.data || [];

  if (!category) {
    return (
      <div className="container-x py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Category not found</h1>
        <Link href="/categories" className="btn-green">Back to Categories</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <div className="flex items-center gap-6 bg-green-50 rounded-2xl p-6 mb-8">
        <div className="relative w-24 h-24 rounded-full overflow-hidden bg-white shrink-0">
          <Image src={category.image} alt={category.name} fill sizes="96px" className="object-cover" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">{category.name}</h1>
          <p className="text-gray-500">{products.length} products available</p>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4">Subcategories</h2>
      {subCategories.length === 0 ? (
        <p className="text-gray-500 mb-8">No subcategories found</p>
      ) : (
        <div className="flex flex-wrap gap-3 mb-10">
          {subCategories.map((sub) => (
            <span key={sub._id} className="border border-gray-200 rounded-full px-4 py-2 text-sm hover:border-green-600 hover:text-green-600">
              {sub.name}
            </span>
          ))}
        </div>
      )}

      <h2 className="text-xl font-bold mb-4">Products</h2>
      {products.length === 0 ? (
        <p className="text-gray-500">No products in this category yet</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
