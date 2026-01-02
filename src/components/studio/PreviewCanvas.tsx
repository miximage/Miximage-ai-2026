import { Loader2 } from 'lucide-react';

interface PreviewCanvasProps {
  imageUrl: string | null;
  isProcessing?: boolean;
  processingText?: string;
}

const PreviewCanvas = ({ imageUrl, isProcessing, processingText }: PreviewCanvasProps) => {
  return (
    <div className="neu-flat rounded-2xl overflow-hidden aspect-[3/4] flex items-center justify-center bg-gradient-to-br from-cyan-600/20 to-blue-600/20">
      {isProcessing ? (
        <div className="flex flex-col items-center gap-4 text-foreground">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
          <p className="text-sm font-medium">{processingText || 'Processing...'}</p>
        </div>
      ) : imageUrl ? (
        <img 
          src={imageUrl} 
          alt="Preview" 
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="text-muted-foreground text-center p-6">
          <p className="text-lg font-medium">Preview</p>
          <p className="text-sm">Upload a photo to get started</p>
        </div>
      )}
    </div>
  );
};

export default PreviewCanvas;
