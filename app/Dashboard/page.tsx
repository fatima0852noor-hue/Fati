import { HiOutlineShoppingBag, HiOutlineChartBar, HiOutlineUserGroup } from "react-icons/hi";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Overview</p>
            <h2 className="text-3xl font-semibold text-slate-900">Admin summary</h2>
          </div>
          <div className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
            Last updated just now
          </div>
        </div>

        <p className="mt-4 max-w-2xl text-slate-600">
          Use this panel to monitor site activity, manage navigation, and take action on orders.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 text-slate-700">
            <HiOutlineShoppingBag className="h-6 w-6" />
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Orders</p>
          </div>
          <p className="mt-6 text-4xl font-semibold text-slate-900">1,254</p>
          <p className="mt-2 text-sm text-slate-500">Total orders this month</p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 text-slate-700">
            <HiOutlineChartBar className="h-6 w-6" />
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Revenue</p>
          </div>
          <p className="mt-6 text-4xl font-semibold text-slate-900">$92.4K</p>
          <p className="mt-2 text-sm text-slate-500">Total revenue this month</p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 text-slate-700">
            <HiOutlineUserGroup className="h-6 w-6" />
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Customers</p>
          </div>
          <p className="mt-6 text-4xl font-semibold text-slate-900">7,832</p>
          <p className="mt-2 text-sm text-slate-500">Active shoppers this month</p>
        </div>
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-slate-900">What to do next</h3>
        <ul className="mt-4 space-y-3 text-slate-600">
          <li>- Review recent orders and customer requests.</li>
          <li>- Update the dashboard sidebar navigation items.</li>
          <li>- Check account and site settings for new promotions.</li>
        </ul>
      </section>
    </div>
  );
}
