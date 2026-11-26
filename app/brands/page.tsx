import Image from "next/image";
import Link from "next/link";
import { getBrands } from "@/lib/api";
import { Brand } from "@/types";

export const revalidate = 3600;

export default async function BrandsPage() {
  const brands: Brand[] = await getBrands();

  return (
    <div className="container-x py-10">
      <div className="bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl p-8 mb-8">
        <h1 className="text-3xl font-bold">Top Brands</h1>
        <p className="opacity-90 mt-1">Shop from your favorite brands</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5">
        {brands.map((brand) => (
          <Link
            key={brand._id}
            href={`/products?brand=${brand._id}`}
            className="group bg-white border border-gray-100 rounded-xl p-4 hover:shadow-lg hover:border-green-200 transition text-center"
          >
            <div className="relative w-full h-28">
              <Image src={brand.image} alt={brand.name} fill sizes="(max-width: 768px) 50vw, 16vw" className="object-contain" />
            </div>
            <h3 className="font-medium mt-2 group-hover:text-green-600">{brand.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
