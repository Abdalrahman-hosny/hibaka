import ProductTable from "@/components/admin/ProductTable";
import { getProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await getProducts({ includeInactive: true });
  return <ProductTable products={products} />;
}
