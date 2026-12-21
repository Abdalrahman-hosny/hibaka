import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import LogoutButton from "@/components/admin/LogoutButton";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");

  return (
    <div className="admin">
      <div className="admin__bar">
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Link href="/" style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>
            حِباكة
          </Link>
          <nav className="admin__tabs">
            <Link href="/admin">نظرة عامة</Link>
            <Link href="/admin/orders">الطلبات</Link>
            <Link href="/admin/products">المنتجات</Link>
          </nav>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Link href="/" className="mini-btn">الموقع</Link>
          <LogoutButton />
        </div>
      </div>
      <div className="admin__body">{children}</div>
    </div>
  );
}
