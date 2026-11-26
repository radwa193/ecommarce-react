import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import SortSelect from "@/components/SortSelect";
import { getBrand, getCategory, getProducts } from "@/lib/api";
import { Product } from "@/types";

type Props = {
  searchParams: Promise<{ category?: string; brand?: string; page?: string; sort?: string }>;
};

export default async function ProductsPage({ searchParams }: Props) {
  const { category, brand, page = "1", sort = "" } = await searchParams;

  let query = `limit=20&page=${page}`;
  if (category) query += `&category[in]=${category}`;
  if (brand) query += `&brand=${brand}`;
  if (sort) query += `&sort=${sort}`;

  const data = await getProducts(query);
  const products: Product[] = data.data || [];
  const numberOfPages: number = data.metadata?.numberOfPages || 1;

  let title = "All Products";
  if (category) {
    const cat = await getCategory(category);
    if (cat) title = cat.name;
  }
  if (brand) {
    const br = await getBrand(brand);
    if (br) title = br.name;
  }

  function pageLink(p: number) {
    let link = `/products?page=${p}`;
    if (category) link += `&category=${category}`;
    if (brand) link += `&brand=${brand}`;
    if (sort) link += `&sort=${sort}`;
    return link;
  }

  return (
    <div className="container-x py-10">
      <div className="bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl p-8 mb-8">
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="opacity-90 mt-1">Explore our complete product collection</p>
      </div>

      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-500">
          Showing <b>{products.length}</b> of <b>{data.results}</b> products
        </p>
        <SortSelect />
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <i className="fa-solid fa-box-open text-5xl mb-4"></i>
          <p>No products found</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}

      {numberOfPages > 1 && (
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: numberOfPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={pageLink(p)}
              className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
                String(p) === page ? "bg-green-600 text-white border-green-600" : "border-gray-200 hover:border-green-600"
              }`}
            >
              {p}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
