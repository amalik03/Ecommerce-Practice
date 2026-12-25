import { Nav, NavLink } from "@/components/Nav";

/* forcing JS not to cache any of the admin pages. We don't want these to be cached 
   because we want the most up-to-date and recent information. 
   We're forcing every admin page to always be dynamically generated
*/
export const dynamic = "force-dynamic";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Nav>
        <NavLink href="/admin">Dashboard</NavLink>
        <NavLink href="/admin/products">Products</NavLink>
        <NavLink href="/admin/users">Customers</NavLink>
        <NavLink href="/admin/orders">Sales</NavLink>
      </Nav>

      <div className="container my-6">{children}</div>
    </>
  );
}
