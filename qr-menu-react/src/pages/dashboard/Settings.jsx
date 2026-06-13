// Settings page
import RestaurantForm from '@/components/dashboard/settings/RestaurantForm';
import AccountInfo from '@/components/dashboard/settings/AccountInfo';
import BrandingForm from '@/components/dashboard/settings/BrandingForm';

export default function SettingsPage() {
  return (
    <section className="pb-10">
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-bold font-cursive">Settings</h1>
        <p className="mt-2 text-(--color-subtext-light)">
          Manage your account and restaurant details.
        </p>
      </div>

      {/* Page Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {/* Forms take 2/3 of the space on desktop */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <RestaurantForm />
          <BrandingForm />
        </div>

        {/* Account info takes 1/3 */}
        <div className="lg:col-span-1">
          <AccountInfo />
        </div>
      </div>
    </section>
  );
}