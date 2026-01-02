import { cn } from '@/lib/utils';

export interface PhotoSize {
  id: string;
  name: string;
  widthInch: number;
  heightInch: number;
  widthMm: number;
  heightMm: number;
}

export const PHOTO_SIZES: PhotoSize[] = [
  { id: '1inch', name: '1 นิ้ว', widthInch: 1, heightInch: 1.3, widthMm: 25, heightMm: 33 },
  { id: '1.5inch', name: '1.5 นิ้ว', widthInch: 1.2, heightInch: 1.6, widthMm: 30, heightMm: 40 },
  { id: '2inch', name: '2 นิ้ว', widthInch: 1.4, heightInch: 1.8, widthMm: 35, heightMm: 45 },
];

interface PhotoSizeSelectorProps {
  selectedSize: PhotoSize;
  onSizeChange: (size: PhotoSize) => void;
}

const PhotoSizeSelector = ({ selectedSize, onSizeChange }: PhotoSizeSelectorProps) => {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground">ขนาดรูป</label>
      <div className="grid grid-cols-3 gap-2">
        {PHOTO_SIZES.map((size) => (
          <button
            key={size.id}
            onClick={() => onSizeChange(size)}
            className={cn(
              "p-3 rounded-xl border-2 transition-all text-center",
              selectedSize.id === size.id
                ? "border-primary bg-primary/10 text-primary"
                : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
            )}
          >
            <div className="font-semibold text-sm">{size.name}</div>
            <div className="text-xs mt-1">{size.widthMm}x{size.heightMm} mm</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PhotoSizeSelector;
