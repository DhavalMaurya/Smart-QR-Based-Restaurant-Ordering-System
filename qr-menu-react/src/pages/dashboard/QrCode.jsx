import { useState, useEffect, useContext } from 'react';
import Button from '@/components/ui/Button';
import QRCodeCard from '@/components/dashboard/qr/QRCodeCard';
import AddTable from '@/components/dashboard/qr/AddTable';
import { createTakeaway, deleteTable, deleteTakeaway, getAllTables, getTakeaway } from '@/services/apis/RestaurantTable';
import { toast } from 'react-toastify';
import { UserContext } from '@/context/User';

export default function QRCodesPage() {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [tables, setTables] = useState([]);
  const [takeawayLoading, setTakeawayLoading] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const { user } = useContext(UserContext);

  // Fetch QR codes from API on mount
  useEffect(() => {
    const fetchQrCodes = async () => {
      setIsLoading(true);
      try {
        // Fetch tables
        const tablesResult = await getAllTables();
        let loadedTables = [];
        
        if (tablesResult?.success && tablesResult?.data) {
          loadedTables = tablesResult.data;
        }

        // Fetch takeaway
        const takeawayResult = await getTakeaway();
        if (takeawayResult?.success && takeawayResult?.data) {
           const takeawayTable = {
              id: takeawayResult.data.id,
              tableNumber: "Takeaway",
              qrCode: takeawayResult.data
           };
           loadedTables = [...loadedTables, takeawayTable];
        }

        setTables(loadedTables);
      } catch (error) {
         console.error("Error loading QR codes:", error);
         toast.error("Failed to load QR codes");
      } finally {
         setIsLoading(false);
      }
    };

    fetchQrCodes();
  }, []);

  const handleSaveTable = (newTableResponse) => {
    // newTableResponse is RestaurantTableResponseDto: { tableNumber, qrCode: { qrType, menuUrl, qrCodeUrl, createdAt } }
    const updatedTables = [...tables, newTableResponse];
    setTables(updatedTables);
    setIsFormVisible(false);
  };

  const handleGenerateTakeaway = async () => {
    setTakeawayLoading(true);
    try {
      const restaurantId = user?.restaurant?.id;
      if (!restaurantId) {
        toast.error("Restaurant not found. Please register your restaurant first.");
        setTakeawayLoading(false);
        return;
      }
      const result = await createTakeaway(restaurantId);
      // The user wants to avoid saving to local storage now. We just update the state.
      if (result?.data) {
        const takeawayTable = {
          id: result.data.id,
          tableNumber: "Takeaway",
          qrCode: result.data
        };
        const updatedTables = [...tables, takeawayTable];
        setTables(updatedTables);
      }
    } catch (e) {
        console.error("Takeaway QR generation failed:", e);
    } finally {
      setTakeawayLoading(false);
    }
  };

  const handleDeleteTable = async (tableId, isTakeaway) => {
    const label = isTakeaway ? "takeaway QR" : "table";
    const confirmDelete = window.confirm(`Are you sure you want to delete this ${label}? The generated QR code will no longer work.`);
    if (!confirmDelete) return;

    try {
      let result;
      if (isTakeaway) {
        result = await deleteTakeaway(tableId);
      } else {
        result = await deleteTable(tableId);
      }
      if (result?.success) {
        setTables((prev) => prev.filter((t) => (t.id || t._id) !== tableId));
      }
    } catch (e) {
      console.error("Delete failed:", e);
    }
  };

  return (
    <section>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
        <div>
          <h1 className="text-4xl font-bold font-cursive">QR Codes</h1>
          <p className="mt-2 text-(--color-subtext-light)">
            Generate and download QR codes for each of your tables or takeaways.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
          <Button 
            variant="secondary" 
            className="w-full sm:w-auto"
            onClick={handleGenerateTakeaway}
            disabled={takeawayLoading}
          >
            <span>🛍️</span>
            {takeawayLoading ? 'Generating...' : 'Generate Takeaway QR'}
          </Button>
          <Button 
            variant="primary" 
            className="w-full sm:w-auto"
            onClick={() => setIsFormVisible(true)}
          >
            <span>➕</span>
            Add New Table QR
          </Button>
        </div>
      </div>

      {/* QR Code Grid */}
      {isLoading ? (
        <div className="flex justify-center mt-16">
          <p className="text-xl font-semibold text-text-light">Loading QR Codes...</p>
        </div>
      ) : tables.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-16 text-center">
          <p className="text-xl font-semibold text-text-light">No QR Codes yet</p>
          <p className="mt-2 text-subtext-light">Click "Add New Table QR" to generate one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {tables.map((table, index) => (
            <QRCodeCard 
              key={index}
              tableId={table.id || table._id}
              tableName={table.tableNumber === "Takeaway" ? "Takeaway QR" : `Table ${table.tableNumber}`} 
              qrCodeUrl={table.qrCode?.qrCodeUrl}
              menuUrl={table.qrCode?.menuUrl}
              onDelete={(id) => handleDeleteTable(id, table.tableNumber === "Takeaway")}
            />
          ))}
        </div>
      )}

      {isFormVisible && (
        <AddTable
          onCancel={() => setIsFormVisible(false)}
          onSave={handleSaveTable}
          restaurantId={user?.restaurant?.id}
        />
      )}
    </section>
  );
}