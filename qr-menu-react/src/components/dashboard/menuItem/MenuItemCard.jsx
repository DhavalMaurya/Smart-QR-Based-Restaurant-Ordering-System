// components/menu/MenuItemCard.tsx
import Card from '@/components/ui/Card';
import ToggleSwitch from '@/components/ui/ToggleSwitch';
import { Pencil, Trash2 } from "lucide-react";

export default function MenuItemCard({ item, onEdit, onDelete, onToggleAvailability }) {
  const availabilityText = item.isAvailable ? 'Available' : 'Not Available';
  // We define the dynamic style classes right here
  const availabilityClass = item.isAvailable ?
  'text-green-600' :
  'text-red-500';

  return (
    // Re-using base Card, passing `p-0` and `overflow-hidden`
    <Card className="p-0 overflow-hidden group">
      {/* Image Container */}
      <div className="h-40 w-full overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.itemName}
          width={400}
          height={200}
          className="h-full w-full object-cover 
                     group-hover:scale-110 transition-transform duration-300" />
      </div>

      {/* Content Container */}
      <div className="p-5">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-bold text-(--color-primary)">
              {item.category?.categoryName?.toUpperCase()}
            </p>
            <h3 className="text-xl font-bold font-cursive">{item.itemName}</h3>
          </div>
          <div className="flex flex-col items-end gap-2">
            <p className="text-xl font-bold">₹{item.price}</p>
            <div className="flex gap-2">
              <button 
                onClick={() => onEdit && onEdit(item)}
                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Edit Item"
              >
                <Pencil size={18} />
              </button>
              <button 
                onClick={() => onDelete && onDelete(item.id || item._id)}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete Item"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex justify-between items-center 
                     mt-4 pt-4 border-t border-dashed border-(--color-border-light)">

          
          <p className={`text-sm font-bold ${availabilityClass}`}>
            {availabilityText}
          </p>
          <ToggleSwitch 
            checked={item.isAvailable}
            onChange={(checked) => onToggleAvailability && onToggleAvailability(item.id || item._id, checked)}
          />
        </div>
      </div>
    </Card>);

}