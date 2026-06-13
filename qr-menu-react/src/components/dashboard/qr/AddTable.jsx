import { useState } from 'react';
import Button from '@/components/ui/Button';
import { createTable } from '@/services/apis/RestaurantTable';

export default function AddTable({ onCancel, onSave, restaurantId }) {
  const [tableNumber, setTableNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!tableNumber.trim()) {
      return;
    }

    setLoading(true);
    try {
      const result = await createTable(restaurantId, tableNumber);
      if (result?.data) {
        onSave(result.data);
      }
    } catch (error) {
      console.error('Add table error:', error);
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
              Add New Table
            </h2>
            <p className="mt-1 text-subtext-light">
              Enter the table number to generate its QR code.
            </p>
          </div>

          {/* Modal Body */}
          <div className="p-6 space-y-4">
            <div>
              <label
                htmlFor="tableNumber"
                className="block text-sm font-medium text-text-light">
                Table Number / Identifier
              </label>
              <input
                type="text"
                id="tableNumber"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                required
                className="mt-1 appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder="E.g., 5 or T-5" />
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-6 flex justify-end space-x-3 bg-background-light rounded-b-2xl border-t border-border-light">
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save & Generate QR'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
