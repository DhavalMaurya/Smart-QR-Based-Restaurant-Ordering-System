
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import MenuItemCard from "@/components/dashboard/menuItem/MenuItemCard";
import AddItemForm from "@/components/dashboard/menuItem/AddItem";
import EditItemForm from "@/components/dashboard/menuItem/EditItem";
import { getAllMenuItem, deleteMenuItem, toggleMenuItemAvailability } from "../../services/apis/MenuItem";

export default function MenuPage() {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isEditFormVisible, setIsEditFormVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMenuItems = async () => {
    setLoading(true);
    const result = await getAllMenuItem();
    if (result?.data) {
      setMenuItems(result.data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const handleSaveItem = (newItemData) => {
    // Prepend the newly saved item returned from the API
    setMenuItems([newItemData, ...menuItems]);
    setIsFormVisible(false);
  };

  const handleEditClick = (item) => {
    setEditingItem(item);
    setIsEditFormVisible(true);
  };

  const handleUpdateItem = (updatedItem) => {
    setMenuItems(menuItems.map(item => 
      (item.id || item._id) === (updatedItem.id || updatedItem._id) ? updatedItem : item
    ));
    setIsEditFormVisible(false);
    setEditingItem(null);
  };

  const handleDeleteItem = async (itemId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this menu item?");
    if (!confirmDelete) return;

    const result = await deleteMenuItem(itemId);
    if (result?.success) {
      setMenuItems(menuItems.filter(item => (item.id || item._id) !== itemId));
    }
  };

  const handleToggleAvailability = async (itemId, newStatus) => {
    // Optimistically apply the new value immediately
    setMenuItems(prev => prev.map(item =>
      (item.id || item._id) === itemId ? { ...item, isAvailable: newStatus } : item
    ));

    // Call API
    const result = await toggleMenuItemAvailability(itemId);

    // If it failed, revert to the previous value
    if (!result?.success) {
      setMenuItems(prev => prev.map(item =>
        (item.id || item._id) === itemId ? { ...item, isAvailable: !newStatus } : item
      ));
    }
  };

  return (
    <section>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-cursive">Your Menu</h1>
          <p className="mt-2 text-(--color-subtext-light)">
            Manage your dishes and their availability.
          </p>
        </div>
        <Button
          variant="primary"
          className="w-full sm:w-auto"
          onClick={() => setIsFormVisible(true)}
        >
          <span>➕</span>
          Add New Item
        </Button>
      </div>

      {/* Menu Grid */}
      {loading ? (
        <div className="flex justify-center items-center mt-16">
          <p className="text-lg text-subtext-light">Loading menu items...</p>
        </div>
      ) : menuItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-16 text-center">
          <p className="text-xl font-semibold text-text-light">No menu items yet</p>
          <p className="mt-2 text-subtext-light">Click "Add New Item" to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {menuItems.map((item) => (
            <MenuItemCard 
              key={item.id || item._id} 
              item={item} 
              onEdit={handleEditClick}
              onDelete={handleDeleteItem}
              onToggleAvailability={handleToggleAvailability}
            />
          ))}
        </div>
      )}

      {/* Add Item Form Modal */}
      {isFormVisible && (
        <AddItemForm
          onCancel={() => setIsFormVisible(false)}
          onSave={handleSaveItem}
        />
      )}

      {/* Edit Item Form Modal */}
      {isEditFormVisible && editingItem && (
        <EditItemForm
          item={editingItem}
          onCancel={() => {
            setIsEditFormVisible(false);
            setEditingItem(null);
          }}
          onSave={handleUpdateItem}
        />
      )}
    </section>
  );
}