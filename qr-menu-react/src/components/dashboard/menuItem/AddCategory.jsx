import { useState } from 'react';
import Button from '@/components/ui/Button';
import { addCategory } from '@/services/apis/Category';

export default function AddCategory({ onCancel, onSave }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      return;
    }

    setLoading(true);
    try {
      const result = await addCategory({ name, description });
      if (result?.data) {
        onSave(result.data);
      }
    } catch (error) {
      console.error('Add category error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
      <div className="bg-surface-light rounded-2xl shadow-xl w-full max-w-md border border-border-light">
        <form onSubmit={handleSubmit}>
          {/* Modal Header */}
          <div className="p-6 border-b border-border-light">
            <h2 className="text-2xl font-bold text-text-light font-cursive">
              Add New Category
            </h2>
            <p className="mt-1 text-subtext-light">
              Create a new category for your menu items.
            </p>
          </div>

          {/* Modal Body */}
          <div className="p-6 space-y-4">
            <div>
              <label
                htmlFor="categoryName"
                className="block text-sm font-medium text-text-light">
                Category Name
              </label>
              <input
                type="text"
                id="categoryName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1 appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder="E.g., Desserts" />
            </div>

            <div>
              <label
                htmlFor="categoryDescription"
                className="block text-sm font-medium text-text-light">
                Description (Optional)
              </label>
              <textarea
                id="categoryDescription"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder="A short description of the category" />
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-6 flex justify-end space-x-3 bg-background-light rounded-b-2xl border-t border-border-light">
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Category'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}