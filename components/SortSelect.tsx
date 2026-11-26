"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function SortSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <select
      defaultValue={searchParams.get("sort") || ""}
      onChange={(e) => handleChange(e.target.value)}
      className="border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-green-600"
    >
      <option value="">Sort by: Default</option>
      <option value="price">Price: Low to High</option>
      <option value="-price">Price: High to Low</option>
      <option value="-ratingsAverage">Top Rated</option>
      <option value="-createdAt">Newest</option>
    </select>
  );
}
