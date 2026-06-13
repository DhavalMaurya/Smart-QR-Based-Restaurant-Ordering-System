import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Trash2 } from 'lucide-react';

// Placeholder QR Code SVG from your HTML
const QRIcon = () => (
  <svg
    width="120"
    height="120"
    viewBox="0 0 256 256"
    xmlns="http://www.w3.org/2000/svg">
    <path
      fill="#4A4A4A"
      d="M104 40H56a16 16 0 0 0-16 16v48a16 16 0 0 0 16 16h48a16 16 0 0 0 16-16V56a16 16 0 0 0-16-16Zm0 64H56V56h48v48Zm0 32H56a16 16 0 0 0-16 16v48a16 16 0 0 0 16 16h48a16 16 0 0 0 16-16v-48a16 16 0 0 0-16-16Zm0 64H56v-48h48v48Zm96-96h-48a16 16 0 0 0-16 16v48a16 16 0 0 0 16 16h48a16 16 0 0 0 16-16V56a16 16 0 0 0-16-16Zm0 64h-48V56h48v48Zm-64 72v-32a8 8 0 0 1 16 0v32a8 8 0 0 1-16 0Zm80-16a8 8 0 0 1-8 8h-24v40a8 8 0 0 1-8 8h-32a8 8 0 0 1 0-16h24V144a8 8 0 0 1 16 0v8h24a8 8 0 0 1 8 8Zm0 32v16a8 8 0 0 1-16 0v-16a8 8 0 0 1 16 0Z" />
  </svg>
);

export default function QRCodeCard({ tableId, tableName, qrCodeUrl, menuUrl, onDelete }) {
  return (
    <Card className="text-center p-6 flex flex-col items-center relative group">
      {onDelete && (
        <button
          onClick={() => onDelete(tableId)}
          className="absolute top-4 right-4 p-2 text-red-500 hover:bg-red-50 hover:text-red-700 rounded-full transition-colors opacity-0 group-hover:opacity-100"
          title="Delete Table"
        >
          <Trash2 size={20} />
        </button>
      )}
      <h3 className="text-2xl font-bold font-cursive">{tableName}</h3>

      {/* QR Code Wrapper */}
      <div className="p-3 bg-white border border-(--color-border-light) rounded-lg mt-4 w-40 h-40 flex items-center justify-center overflow-hidden">
        {qrCodeUrl ? (
          <img src={qrCodeUrl} alt={`QR Code for ${tableName}`} className="w-full h-full object-contain" />
        ) : (
          <QRIcon />
        )}
      </div>

      <p className="text-xs text-(--color-subtext-light) mt-2">
        {menuUrl ? "Scan to order" : "Preview"}
      </p>

      {/* Button wrapper for download */}
      <div className="w-full mt-4">
        {qrCodeUrl ? (
          <a href={qrCodeUrl} download={`qr-${tableName}.png`} target="_blank" rel="noopener noreferrer">
             <Button type="button" variant="secondary" className="text-sm w-full">
                Download
             </Button>
          </a>
        ) : (
          <Button type="button" variant="secondary" className="text-sm w-full" disabled>
             Download
          </Button>
        )}
      </div>
    </Card>
  );
}