import { useState, useCallback, useRef } from 'react';
import { Camera, X, Upload } from 'lucide-react';
import { fileToBase64 } from '@/lib/aiService';

interface ImageUploaderProps {
  onImageSelect: (file: File, base64: string) => void;
  currentImage?: string | null;
  onClear?: () => void;
}

const ImageUploader = ({ onImageSelect, currentImage, onClear }: ImageUploaderProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      return;
    }
    const base64 = await fileToBase64(file);
    onImageSelect(file, base64);
  }, [onImageSelect]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  if (currentImage) {
    return (
      <div className="relative">
        <img 
          src={currentImage} 
          alt="Uploaded" 
          className="w-full h-auto rounded-md object-cover max-h-32"
        />
        {onClear && (
          <button
            onClick={onClear}
            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => inputRef.current?.click()}
      className={`pro-pressed rounded-lg p-4 cursor-pointer transition-all duration-200 border border-dashed ${
        isDragging ? 'border-primary scale-[0.98]' : 'border-border hover:border-muted-foreground'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />
      <div className="flex flex-col items-center gap-2 text-muted-foreground">
        <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
          <Upload className="w-5 h-5" />
        </div>
        <div className="text-center">
          <p className="text-xs font-medium text-foreground">Upload Photo</p>
          <p className="text-[10px]">Click or drop</p>
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;

