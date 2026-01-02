import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

export interface BackgroundColor {
  id: string;
  name: string;
  color: string;
}

export const BACKGROUND_COLORS: BackgroundColor[] = [
  { id: 'white', name: 'ขาว', color: '#FFFFFF' },
  { id: 'blue', name: 'น้ำเงิน', color: '#0066CC' },
  { id: 'red', name: 'แดง', color: '#CC0000' },
  { id: 'lightblue', name: 'ฟ้าอ่อน', color: '#87CEEB' },
  { id: 'gray', name: 'เทา', color: '#808080' },
  { id: 'transparent', name: 'โปร่งใส', color: 'transparent' },
];

interface BackgroundColorPickerProps {
  selectedColor: BackgroundColor;
  onColorChange: (color: BackgroundColor) => void;
}

const BackgroundColorPicker = ({ selectedColor, onColorChange }: BackgroundColorPickerProps) => {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground">สีพื้นหลัง</label>
      <div className="grid grid-cols-6 gap-2">
        {BACKGROUND_COLORS.map((bgColor) => (
          <button
            key={bgColor.id}
            onClick={() => onColorChange(bgColor)}
            className={cn(
              "w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center relative",
              selectedColor.id === bgColor.id
                ? "border-primary ring-2 ring-primary/30"
                : "border-border hover:border-primary/50",
              bgColor.id === 'transparent' && "bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOCIgaGVpZ2h0PSI4IiB2aWV3Qm94PSIwIDAgOCA4IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNjY2MiLz48cmVjdCB4PSI0IiB5PSI0IiB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjY2NjIi8+PC9zdmc+')]"
            )}
            style={{ 
              backgroundColor: bgColor.id !== 'transparent' ? bgColor.color : undefined 
            }}
            title={bgColor.name}
          >
            {selectedColor.id === bgColor.id && (
              <Check className={cn(
                "w-4 h-4",
                bgColor.id === 'white' || bgColor.id === 'lightblue' || bgColor.id === 'transparent'
                  ? "text-primary"
                  : "text-white"
              )} />
            )}
          </button>
        ))}
      </div>
      <p className="text-xs text-muted-foreground text-center">{selectedColor.name}</p>
    </div>
  );
};

export default BackgroundColorPicker;
