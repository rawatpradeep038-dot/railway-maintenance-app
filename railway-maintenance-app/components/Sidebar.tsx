import Link from "next/link"

export default function Sidebar() {
  return (
    <aside className="w-60 bg-slate-900 text-white p-4">
      <h2 className="text-lg font-bold mb-6">Admin Panel</h2>

      <nav className="flex flex-col gap-3">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/rakes">Rakes</Link>
        <Link href="/inventory">Inventory</Link>
      </nav>
    </aside>
  )
}
