import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import ProductDetails from "@/components/ProductDetails";
import { getProduct, getProducts } from "@/lib/api";
import { Product } from "@/types";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product: Product = await getProduct(id);

  if (!product) {
    return (
      <div className="container-x py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Link href="/products" className="btn-green">Back to Shop</Link>
      </div>
    );
  }

  const relatedData = await getProducts(`limit=10&category[in]=${product.category._id}`);
  const related: Product[] = relatedData.data.filter((item: Product) => item._id !== product._id);

  return (
    <div className="container-x py-10">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-green-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/products?category=${product.category._id}`} className="hover:text-green-600">
          {product.category.name}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800">{product.title}</span>
      </nav>

      <ProductDetails product={product} />

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">
            You May Also <span className="text-green-600">Like</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {related.slice(0, 5).map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
