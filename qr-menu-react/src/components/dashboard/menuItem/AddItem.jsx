import { useEffect, useState, useRef } from "react";
import Button from '@/components/ui/Button';
import AddCategory from './AddCategory';
import { getAllCategory } from '@/services/apis/Category';
import { addMenuItem } from '@/services/apis/MenuItem';

export default function AddItemForm({ onCancel, onSave }) {
  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [mealType, setMealType] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [categories, setCategories] = useState([]);
  const [isCategoryFormVisible, setIsCategoryFormVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  const fetchCategories = async () => {
    const result = await getAllCategory();
    console.log("getAllCategory response:", result);
    if (Array.isArray(result?.data)) {
      setCategories(result.data);
    } else if (Array.isArray(result)) {
      setCategories(result);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!itemName.trim() || !category || !price.trim()) {
      return;
    }

    setLoading(true);
    try {
      const itemData = {
        itemName,
        description,
        categoryId: parseInt(category),
        price: parseFloat(price),
        mealType,
      };

      const result = await addMenuItem(itemData, imageFile);
      if (result?.data) {
        onSave(result.data);
      }
    } catch (error) {
      console.error("Add item error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveCategory = (newCategory) => {
    setCategories([...categories, newCategory]);
    setCategory(String(newCategory.id));
    setIsCategoryFormVisible(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-surface-light rounded-2xl shadow-xl w-full max-w-lg border border-border-light">
        <form onSubmit={handleSubmit}>
          <div className="p-6 border-b border-border-light">
            <h2 className="text-2xl font-bold text-text-light font-cursive">
              Add New Menu Item
            </h2>
            <p className="mt-1 text-subtext-light">
              Fill in the details for your new dish.
            </p>
          </div>

          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="itemName"
                  className="block text-sm font-medium text-text-light">
                  Item Name
                </label>
                <input
                  type="text"
                  id="itemName"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  required
                  className="mt-1 appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                  placeholder="E.g., Paneer Tikka" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label
                    htmlFor="itemCategory"
                    className="block text-sm font-medium text-text-light">
                    Category
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsCategoryFormVisible(true)}
                    className="text-sm font-medium text-primary hover:text-orange-600">
                    + Add New
                  </button>
                </div>
                <select
                  id="itemCategory"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
                  <option value="" disabled>
                    Select a category
                  </option>
                  {categories.map((cat) => (
                    <option key={cat.id || cat.id} value={cat.id || cat.id}>
                      {cat.categoryName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="itemDescription"
                className="block text-sm font-medium text-text-light">
                Description
              </label>
              <textarea
                id="itemDescription"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder="Describe the dish (ingredients, taste, etc.)" />
            </div>

            {/* Price */}
            <div>
              <label
                htmlFor="itemPrice"
                className="block text-sm font-medium text-text-light">
                Price
              </label>
              <input
                type="number"
                id="itemPrice"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                min="0"
                step="0.01"
                className="mt-1 appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder="E.g., 250" />
            </div>

            {/* Meal Type */}
            <div>
              <label
                htmlFor="itemMealType"
                className="block text-sm font-medium text-text-light">
                Meal Type
              </label>
              <select
                id="itemMealType"
                value={mealType}
                onChange={(e) => setMealType(e.target.value)}
                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
                <option value="" disabled>
                  Select meal type
                </option>
                <option value="VEG">Veg</option>
                <option value="NON_VEG">Non-Veg</option>
              </select>
            </div>

            {/* Image Upload */}
            <div>
              <label
                htmlFor="itemImage"
                className="block text-sm font-medium text-text-light mb-2">
                Upload Product Image
              </label>
              <div className="border border-dashed border-border-light rounded-lg p-4 text-center">
                {imagePreview ? (
                  <div className="flex items-center space-x-4">
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-border-light shrink-0">
                      <img src={imagePreview} alt="Preview" className="object-cover w-full h-full" />
                    </div>
                    <Button type="button" variant="secondary" onClick={removeImage}>
                      Remove Image
                    </Button>
                  </div>
                ) : (
                  <div>
                    <input
                      type="file"
                      id="itemImage"
                      ref={fileInputRef}
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                    <Button type="button" onClick={() => fileInputRef.current?.click()}>
                      Choose Image
                    </Button>
                    <p className="mt-2 text-xs text-subtext-light">PNG, JPG, WEBP up to 5MB</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="p-6 flex justify-end space-x-3 bg-background-light rounded-b-2xl border-t border-border-light">
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Item'}
            </Button>
          </div>
        </form>
      </div>

      {isCategoryFormVisible && (
        <AddCategory
          onCancel={() => setIsCategoryFormVisible(false)}
          onSave={handleSaveCategory}
        />
      )}
    </div>
  );
}