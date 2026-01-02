import { useCallback } from 'react';
import { Upload, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PhotoUploaderProps {
  onImageSelect: (file: File) => void;
}

const PhotoUploader = ({ onImageSelect }: PhotoUploaderProps) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  }, [onImageSelect]);

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  }, [onImageSelect]);

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  }, []);

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className="border-2 border-dashed border-primary/30 rounded-2xl p-12 text-center hover:border-primary/60 transition-colors bg-card/50 backdrop-blur-sm"
    >
      <div className="flex flex-col items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <Camera className="w-10 h-10 text-primary" />
        </div>
        
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            อัปโหลดรูปถ่าย
          </h3>
          <p className="text-muted-foreground text-sm">
            ลากไฟล์มาวางที่นี่ หรือคลิกเพื่อเลือกไฟล์
          </p>
        </div>
        
        <label htmlFor="photo-upload">
          <Button asChild className="cursor-pointer">
            <span>
              <Upload className="w-4 h-4 mr-2" />
              เลือกรูปภาพ
            </span>
          </Button>
          <input
            id="photo-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
        
        <p className="text-xs text-muted-foreground">
          รองรับไฟล์ JPG, PNG, WEBP
        </p>
      </div>
    </div>
  );
};

export default PhotoUploader;
