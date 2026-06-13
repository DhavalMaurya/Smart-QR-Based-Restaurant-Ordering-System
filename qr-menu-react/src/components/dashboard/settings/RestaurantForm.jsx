import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useState, useEffect } from "react";
import { getUserDetails } from "@/services/apis/Profile";
import { updateMyRestaurant } from "@/services/apis/Restaurant";

export default function RestaurantForm() {
  const [form, setForm] = useState({
    restaurantName: "",
    email: "",
    address: "",
    phoneNumber: "",
    description: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      const result = await getUserDetails();
      if (result?.success && result.data?.restaurant) {
        const d = result.data.restaurant;
        setForm({
          restaurantName: d.restaurantName || "",
          email: d.email || "",
          address: d.address || "",
          phoneNumber: d.phoneNumber || "",
          description: d.description || "",
        });
      }
      setIsLoading(false);
    };
    load();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    await updateMyRestaurant(form);
    setIsSaving(false);
  };

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-(--color-border-light) rounded w-1/3" />
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-10 bg-(--color-border-light) rounded" />
          ))}
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-2xl font-bold font-cursive border-b border-dashed border-(--color-border-light) pb-4 mb-6">
        Restaurant Details
      </h3>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          label="Restaurant Name"
          type="text"
          name="restaurantName"
          value={form.restaurantName}
          onChange={handleChange}
          placeholder="e.g. The Chai Spot"
        />

        <Input
          label="Contact Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="restaurant@example.com"
        />

        <Input
          label="Phone Number"
          type="tel"
          name="phoneNumber"
          value={form.phoneNumber}
          onChange={handleChange}
          placeholder="+91 98765 43210"
        />

        <Input
          label="Address"
          type="text"
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Street, City, State"
        />

        {/* Description textarea */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-(--color-text-light)">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            placeholder="Tell customers a bit about your restaurant..."
            className="w-full rounded-lg border border-(--color-border-light) bg-transparent px-3 py-2.5 text-sm text-(--color-text-light) placeholder:text-(--color-subtext-light) focus:outline-none focus:ring-2 focus:ring-(--color-primary)/40 resize-none transition"
          />
        </div>

        <div className="flex justify-end pt-2">
          <Button variant="primary" type="submit" disabled={isSaving}>
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </Card>
  );
}