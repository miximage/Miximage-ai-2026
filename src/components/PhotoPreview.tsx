import { useEffect, useRef, useState } from 'react';
import { PhotoSize } from './PhotoSizeSelector';
import { BackgroundColor } from './BackgroundColorPicker';

interface PhotoPreviewProps {
  imageUrl: string | null;
  photoSize: PhotoSize;
  backgroundColor: BackgroundColor;
  isProcessing?: boolean;
}

const PhotoPreview = ({ imageUrl, photoSize, backgroundColor, isProcessing }: PhotoPreviewProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [aspectRatio] = useState(photoSize.widthInch / photoSize.heightInch);

  useEffect(() => {
    if (!imageUrl || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // Calculate dimensions based on photo size ratio
      const ratio = photoSize.widthInch / photoSize.heightInch;
      const maxWidth = 300;
      const maxHeight = 400;
      
      let canvasWidth = maxWidth;
      let canvasHeight = canvasWidth / ratio;
      
      if (canvasHeight > maxHeight) {
        canvasHeight = maxHeight;
        canvasWidth = canvasHeight * ratio;
      }
      
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
      
      // Draw background
      if (backgroundColor.id === 'transparent') {
        // Draw checkerboard pattern for transparent
        const squareSize = 10;
        for (let x = 0; x < canvas.width; x += squareSize) {
          for (let y = 0; y < canvas.height; y += squareSize) {
            ctx.fillStyle = ((x + y) / squareSize) % 2 === 0 ? '#ccc' : '#fff';
            ctx.fillRect(x, y, squareSize, squareSize);
          }
        }
      } else {
        ctx.fillStyle = backgroundColor.color;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      // Calculate image positioning (cover)
      const imgRatio = img.width / img.height;
      let drawWidth, drawHeight, drawX, drawY;
      
      if (imgRatio > ratio) {
        drawHeight = canvas.height;
        drawWidth = drawHeight * imgRatio;
        drawX = (canvas.width - drawWidth) / 2;
        drawY = 0;
      } else {
        drawWidth = canvas.width;
        drawHeight = drawWidth / imgRatio;
        drawX = 0;
        drawY = (canvas.height - drawHeight) / 2;
      }
      
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    };
    img.src = imageUrl;
  }, [imageUrl, photoSize, backgroundColor]);

  if (!imageUrl) {
    return (
      <div 
        className="w-full max-w-[300px] mx-auto bg-muted rounded-xl flex items-center justify-center"
        style={{ aspectRatio: `${photoSize.widthInch}/${photoSize.heightInch}` }}
      >
        <p className="text-muted-foreground text-sm">ตัวอย่างรูป</p>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-[300px] mx-auto">
      <canvas 
        ref={canvasRef} 
        className="w-full h-auto rounded-xl shadow-lg border border-border"
      />
      {isProcessing && (
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm rounded-xl flex items-center justify-center">
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-muted-foreground">กำลังประมวลผล...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoPreview;
