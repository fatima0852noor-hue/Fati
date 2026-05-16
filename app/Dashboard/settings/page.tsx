export default function DashboardSettingsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Account Settings</h2>
        <p className="mt-3 text-slate-600">
          Adjust your dashboard preferences, update account details, and manage site settings from here.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-lg font-semibold text-slate-900">Profile</h3>
          <p className="mt-2 text-sm text-slate-600">Change your profile information and admin contact details.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-lg font-semibold text-slate-900">Notifications</h3>
          <p className="mt-2 text-sm text-slate-600">Configure alerts for orders, inventory, and customer requests.</p>
        </div>
      </section>
    </div>
  );
}
