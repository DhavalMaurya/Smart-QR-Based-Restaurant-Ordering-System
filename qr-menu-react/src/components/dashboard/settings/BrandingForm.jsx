import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { useState, useEffect, useRef } from "react";
import { getUserDetails } from "@/services/apis/Profile";
import { updateBranding } from "@/services/apis/Restaurant";
import { ImagePlus, X } from "lucide-react";

export default function BrandingForm() {
  const [form, setForm] = useState({
    primaryColor: "#38e07b",
    secondaryColor: "#e8f2ec",
    backgroundColor: "#f6f8f7"
  });
  
  const [bannerFile, setBannerFile] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);
  
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const bannerInputRef = useRef(null);
  const logoInputRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      const result = await getUserDetails();
      if (result?.success && result.data?.restaurant) {
        const r = result.data.restaurant;
        if (r.primaryColor) setForm(prev => ({ ...prev, primaryColor: r.primaryColor }));
        if (r.secondaryColor) setForm(prev => ({ ...prev, secondaryColor: r.secondaryColor }));
        if (r.backgroundColor) setForm(prev => ({ ...prev, backgroundColor: r.backgroundColor }));
        if (r.bannerUrl) setBannerPreview(r.bannerUrl);
        if (r.logoUrl) setLogoPreview(r.logoUrl);
      }
      setIsLoading(false);
    };
    load();
  }, []);

  const handleColorChange = (e, field) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const handleResetToDefault = () => {
    setForm({
      primaryColor: "",
      secondaryColor: "",
      backgroundColor: ""
    });
    // This will send empty strings, and backend will set them to null in DB, returning to Tailwind defaults
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (type === "banner") {
        setBannerFile(file);
        setBannerPreview(reader.result);
      } else {
        setLogoFile(file);
        setLogoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearImage = (type) => {
    if (type === "banner") {
      setBannerFile(null);
      setBannerPreview(null);
      if (bannerInputRef.current) bannerInputRef.current.value = "";
    } else {
      setLogoFile(null);
      setLogoPreview(null);
      if (logoInputRef.current) logoInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    const formData = new FormData();
    if (bannerFile) formData.append("banner", bannerFile);
    if (logoFile) formData.append("logo", logoFile);
    formData.append("primaryColor", form.primaryColor);
    formData.append("secondaryColor", form.secondaryColor);
    formData.append("backgroundColor", form.backgroundColor);
    
    const result = await updateBranding(formData);
    if (result?.success) {
      // Clear file objects after successful upload but keep previews
      setBannerFile(null);
      setLogoFile(null);
    }
    
    setIsSaving(false);
  };

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-(--color-border-light) rounded w-1/3" />
          <div className="h-40 bg-(--color-border-light) rounded w-full" />
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-2xl font-bold font-cursive border-b border-dashed border-(--color-border-light) pb-4 mb-6">
        Menu Branding
      </h3>
      <p className="text-sm text-(--color-subtext-light) mb-6">
        Customize how your menu looks to your customers. Upload a banner, a logo, and pick your brand color.
      </p>

      <form className="space-y-6" onSubmit={handleSubmit}>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Primary Color Picker */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-(--color-text-light)">Primary Color</label>
            <div className="flex items-center gap-3">
              <input 
                type="color" 
                value={form.primaryColor || "#38e07b"}
                onChange={(e) => handleColorChange(e, "primaryColor")}
                className="w-10 h-10 rounded cursor-pointer border-0 p-0"
              />
              <input 
                type="text" 
                value={form.primaryColor || "#38E07B"}
                onChange={(e) => handleColorChange(e, "primaryColor")}
                className="w-24 text-sm rounded-lg border border-(--color-border-light) bg-transparent px-3 py-2 text-(--color-text-light) focus:outline-none uppercase"
                maxLength={7}
              />
            </div>
          </div>

          {/* Secondary Color Picker */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-(--color-text-light)">Secondary Color</label>
            <div className="flex items-center gap-3">
              <input 
                type="color" 
                value={form.secondaryColor || "#e8f2ec"}
                onChange={(e) => handleColorChange(e, "secondaryColor")}
                className="w-10 h-10 rounded cursor-pointer border-0 p-0"
              />
              <input 
                type="text" 
                value={form.secondaryColor || "#E8F2EC"}
                onChange={(e) => handleColorChange(e, "secondaryColor")}
                className="w-24 text-sm rounded-lg border border-(--color-border-light) bg-transparent px-3 py-2 text-(--color-text-light) focus:outline-none uppercase"
                maxLength={7}
              />
            </div>
          </div>

          {/* Background Color Picker */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-(--color-text-light)">Background Color</label>
            <div className="flex items-center gap-3">
              <input 
                type="color" 
                value={form.backgroundColor || "#f6f8f7"}
                onChange={(e) => handleColorChange(e, "backgroundColor")}
                className="w-10 h-10 rounded cursor-pointer border-0 p-0"
              />
              <input 
                type="text" 
                value={form.backgroundColor || "#F6F8F7"}
                onChange={(e) => handleColorChange(e, "backgroundColor")}
                className="w-24 text-sm rounded-lg border border-(--color-border-light) bg-transparent px-3 py-2 text-(--color-text-light) focus:outline-none uppercase"
                maxLength={7}
              />
            </div>
          </div>
        </div>

        {/* Banner Upload */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-(--color-text-light)">Menu Banner Image (Optional)</label>
          <p className="text-xs text-(--color-subtext-light)">Recommended ratio 3:1 (e.g. 1200x400px)</p>
          
          <div className="relative w-full h-40 rounded-xl border-2 border-dashed border-(--color-border-light) bg-gray-50 flex items-center justify-center overflow-hidden group">
            {bannerPreview ? (
              <>
                <img src={bannerPreview} alt="Banner Preview" className="w-full h-full object-cover" />
                <button 
                  type="button"
                  onClick={() => clearImage("banner")}
                  className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-md"
                >
                  <X size={16} />
                </button>
              </>
            ) : (
              <div className="text-center">
                <ImagePlus className="mx-auto text-gray-400 mb-2" size={32} />
                <p className="text-sm text-gray-500">Click to upload banner</p>
              </div>
            )}
            <input 
              type="file" 
              ref={bannerInputRef}
              onChange={(e) => handleFileChange(e, "banner")}
              accept="image/*" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              title=""
            />
          </div>
        </div>

        {/* Logo Upload */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-(--color-text-light)">Restaurant Logo (Optional)</label>
          <p className="text-xs text-(--color-subtext-light)">Square image recommended (e.g. 200x200px)</p>
          
          <div className="relative w-24 h-24 rounded-full border-2 border-dashed border-(--color-border-light) bg-gray-50 flex items-center justify-center overflow-hidden group shadow-sm">
            {logoPreview ? (
              <>
                <img src={logoPreview} alt="Logo Preview" className="w-full h-full object-cover" />
                <button 
                  type="button"
                  onClick={() => clearImage("logo")}
                  className="absolute inset-0 m-auto w-8 h-8 flex items-center justify-center bg-red-500/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                >
                  <X size={16} />
                </button>
              </>
            ) : (
              <div className="text-center">
                <ImagePlus className="mx-auto text-gray-400" size={24} />
              </div>
            )}
            <input 
              type="file" 
              ref={logoInputRef}
              onChange={(e) => handleFileChange(e, "logo")}
              accept="image/*" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              title=""
            />
          </div>
        </div>

        {/* Preview mini-card */}
        <div className="mt-8 p-4 rounded-xl border border-(--color-border-light) bg-white">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Live Menu Preview</h4>
          <div className="rounded-lg overflow-hidden border border-gray-100 shadow-sm relative">
            <div className="h-20 w-full bg-gray-200">
              {bannerPreview && <img src={bannerPreview} className="w-full h-full object-cover" alt="" />}
            </div>
            
            <div 
              className="px-4 pb-4 pt-10 relative"
              style={{ backgroundColor: form.backgroundColor || "#f6f8f7" }}
            >
              <div className="absolute -top-8 left-4 w-16 h-16 rounded-full border-4 border-white overflow-hidden shadow-sm" style={{ backgroundColor: form.backgroundColor || "#f6f8f7" }}>
                {logoPreview && <img src={logoPreview} className="w-full h-full object-cover" alt="" />}
              </div>
              <div className="h-4 w-1/2 rounded mb-2" style={{ backgroundColor: form.secondaryColor || "#e8f2ec" }}></div>
              <div className="h-3 w-1/3 rounded mb-4" style={{ backgroundColor: form.secondaryColor || "#e8f2ec" }}></div>
              <div 
                className="h-8 w-full rounded-md text-white text-xs flex items-center justify-center font-medium"
                style={{ backgroundColor: form.primaryColor || "#38e07b" }}
              >
                Place Order
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center pt-2">
          <Button variant="outline" type="button" onClick={handleResetToDefault} disabled={isSaving}>
            Set to Default Theme
          </Button>
          <Button variant="primary" type="submit" disabled={isSaving}>
            {isSaving ? "Uploading & Saving..." : "Save Branding"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
