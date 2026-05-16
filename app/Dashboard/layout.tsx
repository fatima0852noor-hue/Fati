import Link from "next/link";
import type { ReactNode } from "react";
import { HiOutlineHome, HiOutlineUsers, HiOutlineCog } from "react-icons/hi";

export const metadata = {
  title: "Admin Dashboard",
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white/95 px-6 py-4 shadow-sm sticky top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Admin Panel</p>
            <h1 className="text-2xl font-semibold">Dashboard</h1>
          </div>
          <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
            Welcome back, Admin
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 lg:px-8">
        <aside className="hidden w-80 shrink-0 space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:block">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold">Navigation</h2>
            <p className="text-sm text-slate-500">Manage store content and access tools</p>
          </div>

          <nav className="space-y-2">
            <Link
              href="/Dashboard"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <HiOutlineHome className="h-5 w-5" />
              Overview
            </Link>
            <Link
              href="/Dashboard/sidebar"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <HiOutlineUsers className="h-5 w-5" />
              Sidebar Settings
            </Link>
            <Link
              href="/Dashboard/settings"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <HiOutlineCog className="h-5 w-5" />
              Account Settings
            </Link>
              <Link
              href="/Dashboard/add-product"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <HiOutlineCog className="h-5 w-5" />
              Add Product
            </Link>
             <Link
              href="/Dashboard/userList"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <HiOutlineCog className="h-5 w-5" />
              User List
            </Link>
             <Link
              href="/Dashboard/detailuser"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <HiOutlineCog className="h-5 w-5" />
              User Details
            </Link>
             <Link
              href="/Dashboard/deleteuser"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <HiOutlineCog className="h-5 w-5" />
              Delete User
            </Link>
          </nav>
{/* 
          <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">Quick actions</p>
            <ul className="mt-3 space-y-2">
              <li>Review orders</li>
              <li>Manage inventory</li>
              <li>Update sidebar links</li>
            </ul>
          </div> */}
        <Link
              href="/"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <HiOutlineCog className="h-5 w-5" />
          <button>Logout</button>
            </Link>

            
        </aside>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
