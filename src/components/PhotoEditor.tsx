import { useState, useCallback, useEffect } from 'react';
import { Download, RotateCcw, Wand2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import PhotoUploader from './PhotoUploader';
import PhotoPreview from './PhotoPreview';
import PhotoSizeSelector, { PHOTO_SIZES, PhotoSize } from './PhotoSizeSelector';
import BackgroundColorPicker, { BACKGROUND_COLORS, BackgroundColor } from './BackgroundColorPicker';
import { removeBackground, loadImage, applyBackgroundColor } from '@/lib/backgroundRemoval';

const PhotoEditor = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [backgroundRemovedBlob, setBackgroundRemovedBlob] = useState<Blob | null>(null);
  const [selectedSize, setSelectedSize] = useState<PhotoSize>(PHOTO_SIZES[0]);
  const [selectedColor, setSelectedColor] = useState<BackgroundColor>(BACKGROUND_COLORS[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleImageSelect = useCallback(async (file: File) => {
    const imageUrl = URL.createObjectURL(file);
    setOriginalImage(imageUrl);
    setProcessedImage(imageUrl);
    setBackgroundRemovedBlob(null);
    setProgress(0);
    toast.success('อัปโหลดรูปสำเร็จ');
  }, []);

  const handleRemoveBackground = useCallback(async () => {
    if (!originalImage) return;

    setIsProcessing(true);
    setProgress(0);
    
    try {
      toast.info('กำลังโหลดโมเดล AI... อาจใช้เวลาสักครู่');
      
      const response = await fetch(originalImage);
      const blob = await response.blob();
      const imageElement = await loadImage(blob);
      
      const resultBlob = await removeBackground(imageElement, (p) => {
        setProgress(p);
      });
      
      setBackgroundRemovedBlob(resultBlob);
      
      // Apply current background color
      const resultImage = await loadImage(resultBlob);
      if (selectedColor.id !== 'transparent') {
        const coloredBlob = await applyBackgroundColor(resultImage, selectedColor.color);
        setProcessedImage(URL.createObjectURL(coloredBlob));
      } else {
        setProcessedImage(URL.createObjectURL(resultBlob));
      }
      
      toast.success('ลบพื้นหลังสำเร็จ!');
    } catch (error) {
      console.error('Error removing background:', error);
      toast.error('เกิดข้อผิดพลาดในการลบพื้นหลัง');
    } finally {
      setIsProcessing(false);
    }
  }, [originalImage, selectedColor]);

  // Apply background color when it changes
  useEffect(() => {
    const applyColor = async () => {
      if (!backgroundRemovedBlob) return;
      
      try {
        const imageElement = await loadImage(backgroundRemovedBlob);
        if (selectedColor.id !== 'transparent') {
          const coloredBlob = await applyBackgroundColor(imageElement, selectedColor.color);
          setProcessedImage(URL.createObjectURL(coloredBlob));
        } else {
          setProcessedImage(URL.createObjectURL(backgroundRemovedBlob));
        }
      } catch (error) {
        console.error('Error applying background color:', error);
      }
    };
    
    applyColor();
  }, [selectedColor, backgroundRemovedBlob]);

  const handleDownload = useCallback(async () => {
    if (!processedImage) return;

    try {
      const response = await fetch(processedImage);
      const blob = await response.blob();
      
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `id-photo-${selectedSize.id}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('ดาวน์โหลดรูปสำเร็จ!');
    } catch (error) {
      console.error('Error downloading:', error);
      toast.error('เกิดข้อผิดพลาดในการดาวน์โหลด');
    }
  }, [processedImage, selectedSize]);

  const handleReset = useCallback(() => {
    setOriginalImage(null);
    setProcessedImage(null);
    setBackgroundRemovedBlob(null);
    setProgress(0);
    setSelectedSize(PHOTO_SIZES[0]);
    setSelectedColor(BACKGROUND_COLORS[0]);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            📸 สร้างรูปติดบัตร
          </h1>
          <p className="text-muted-foreground">
            อัปโหลดรูป ลบพื้นหลังอัตโนมัติ เลือกขนาดและสีพื้นหลัง
          </p>
        </div>

        {!originalImage ? (
          <div className="max-w-xl mx-auto">
            <PhotoUploader onImageSelect={handleImageSelect} />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Preview Section */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-6 shadow-lg border border-border">
                <h2 className="text-lg font-semibold mb-4 text-center">ตัวอย่างรูป</h2>
                <PhotoPreview 
                  imageUrl={processedImage}
                  photoSize={selectedSize}
                  backgroundColor={selectedColor}
                  isProcessing={isProcessing}
                />
                
                {isProcessing && (
                  <div className="mt-4 space-y-2">
                    <Progress value={progress} className="h-2" />
                    <p className="text-xs text-center text-muted-foreground">
                      กำลังประมวลผล AI... {progress}%
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Controls Section */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-6 shadow-lg border border-border space-y-6">
                <PhotoSizeSelector 
                  selectedSize={selectedSize}
                  onSizeChange={setSelectedSize}
                />
                
                <BackgroundColorPicker 
                  selectedColor={selectedColor}
                  onColorChange={setSelectedColor}
                />
                
                <div className="space-y-3">
                  <Button 
                    onClick={handleRemoveBackground}
                    disabled={isProcessing}
                    className="w-full"
                    variant="secondary"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        กำลังลบพื้นหลัง...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-4 h-4 mr-2" />
                        ลบพื้นหลังอัตโนมัติ (AI)
                      </>
                    )}
                  </Button>
                  
                  <Button 
                    onClick={handleDownload}
                    disabled={!processedImage || isProcessing}
                    className="w-full"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    ดาวน์โหลดรูป
                  </Button>
                  
                  <Button 
                    onClick={handleReset}
                    variant="outline"
                    className="w-full"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    เริ่มใหม่
                  </Button>
                </div>
              </div>
              
              <div className="bg-muted/50 rounded-xl p-4 text-sm text-muted-foreground">
                <p className="font-medium mb-2">💡 เคล็ดลับ:</p>
                <ul className="list-disc list-inside space-y-1 text-xs">
                  <li>ใช้รูปที่มีแสงสว่างเพียงพอ</li>
                  <li>หน้าตรง ไม่สวมหมวกหรือแว่นกันแดด</li>
                  <li>พื้นหลังเรียบจะให้ผลลัพธ์ที่ดีที่สุด</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PhotoEditor;
