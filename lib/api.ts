export const API = "https://ecommerce.routemisr.com/api/v1";

export async function getProducts(query = "") {
  const res = await fetch(`${API}/products?${query}`);
  return res.json();
}

export async function getProduct(id: string) {
  const res = await fetch(`${API}/products/${id}`);
  const data = await res.json();
  return data.data;
}

export async function getCategories() {
  const res = await fetch(`${API}/categories`);
  const data = await res.json();
  return data.data;
}

export async function getCategory(id: string) {
  const res = await fetch(`${API}/categories/${id}`);
  const data = await res.json();
  return data.data;
}

export async function getSubCategories(categoryId: string) {
  const res = await fetch(`${API}/categories/${categoryId}/subcategories`);
  const data = await res.json();
  return data.data;
}

export async function getBrands() {
  const res = await fetch(`${API}/brands`);
  const data = await res.json();
  return data.data;
}

export async function getBrand(id: string) {
  const res = await fetch(`${API}/brands/${id}`);
  const data = await res.json();
  return data.data;
}
