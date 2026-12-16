import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2>Dashboard Nav inside Dashboard Layout</h2>
      <nav className="bg-gray-400 text-white p-4 flex gap-4">
        <Link href={"/dashboard"}>Dashboard Home</Link> |
        <Link href={"/dashboard/users"}>Users</Link> |
        <Link href={"/dashboard/settings"}>Settings</Link>
      </nav>
      <main className="outline outline-amber-300 px-4 py-10">{children}</main>
    </div>
  );
}
