import { useState, useCallback } from 'react';
import { RotateCcw, Sparkles, Wand2, Copy, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import ImageUploader from './ImageUploader';
import WorkspaceCanvas from './WorkspaceCanvas';
import StyleChips from './StyleChips';
import {
  Gender,
  ASPECT_RATIOS,
  STYLE_CATEGORIES,
  BACKGROUNDS_STUDIO,
  BACKGROUNDS_LOCATION,
  BACKGROUNDS_MEMORIAL,
  LIGHTINGS,
  POSES,
  HAIR_COLORS,
  OUTFIT_COLORS,
  getOutfitsByGender,
  getHairstylesByGender,
  getMakeupsByGender,
  StyleOption,
} from '@/lib/styleConstants';
import {
  analyzePhoto,
  draftPrompt,
  generatePortrait,
} from '@/lib/aiService';

type ProcessingStep = 'idle' | 'analyzing' | 'drafting' | 'rendering';

const StudioPanel = () => {
  // Image states
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [currentPreview, setCurrentPreview] = useState<string | null>(null);
  
  // 7 Layer Style states
  const [gender, setGender] = useState<Gender>('female');
  const [aspectRatio, setAspectRatio] = useState(ASPECT_RATIOS[1]);
  const [selectedOutfit, setSelectedOutfit] = useState<StyleOption | null>(null);
  const [selectedOutfitColor, setSelectedOutfitColor] = useState(OUTFIT_COLORS[0]);
  const [selectedBackground, setSelectedBackground] = useState(BACKGROUNDS_STUDIO[0]);
  const [selectedLighting, setSelectedLighting] = useState(LIGHTINGS[0]);
  const [selectedPose, setSelectedPose] = useState(POSES[0]);
  const [selectedHairstyle, setSelectedHairstyle] = useState<StyleOption | null>(null);
  const [selectedHairColor, setSelectedHairColor] = useState(HAIR_COLORS[0]);
  const [selectedMakeup, setSelectedMakeup] = useState<StyleOption | null>(null);
  
  const [selectedCategory, setSelectedCategory] = useState(STYLE_CATEGORIES[0]);
  const [customDetails, setCustomDetails] = useState('');
  
  // AI states
  const [aiPrompt, setAiPrompt] = useState('');
  const [processingStep, setProcessingStep] = useState<ProcessingStep>('idle');

  const handleImageSelect = useCallback(async (file: File, base64: string) => {
    setUploadedImage(base64);
    setCurrentPreview(base64);
    setGeneratedImages([]);
    setAiPrompt('');
    
    setProcessingStep('analyzing');
    try {
      const result = await analyzePhoto(base64);
      setGender(result.gender);
      
      const outfits = getOutfitsByGender(result.gender);
      const hairstyles = getHairstylesByGender(result.gender);
      const makeups = getMakeupsByGender(result.gender);
      setSelectedOutfit(outfits[0]);
      setSelectedHairstyle(hairstyles[0]);
      setSelectedMakeup(makeups[0]);
      
      toast.success(`ตรวจพบ: ${result.gender === 'male' ? 'ผู้ชาย' : 'ผู้หญิง'}`);
    } catch (error) {
      console.error('Gender analysis failed:', error);
      const outfits = getOutfitsByGender('female');
      const hairstyles = getHairstylesByGender('female');
      const makeups = getMakeupsByGender('female');
      setSelectedOutfit(outfits[0]);
      setSelectedHairstyle(hairstyles[0]);
      setSelectedMakeup(makeups[0]);
    } finally {
      setProcessingStep('idle');
    }
  }, []);

  const handleClearImage = useCallback(() => {
    setUploadedImage(null);
    setCurrentPreview(null);
    setGeneratedImages([]);
    setAiPrompt('');
    setProcessingStep('idle');
  }, []);

  const handleAnalyzeAndDraft = useCallback(async () => {
    if (!uploadedImage) {
      toast.error('กรุณาอัปโหลดรูปภาพก่อน');
      return;
    }

    setProcessingStep('drafting');
    try {
      const result = await draftPrompt({
        imageBase64: uploadedImage,
        gender,
        outfit: selectedOutfit?.value,
        outfitColor: selectedOutfitColor.value,
        background: selectedBackground.value,
        lighting: selectedLighting.value,
        hairstyle: selectedHairstyle?.value,
        hairColor: selectedHairColor.value,
        pose: selectedPose.value,
        makeup: selectedMakeup?.value,
        customDetails,
        aspectRatio: aspectRatio.value,
      });
      
      setAiPrompt(result.prompt);
      toast.success('สร้าง Prompt สำเร็จ!');
    } catch (error) {
      console.error('Draft prompt failed:', error);
      toast.error('เกิดข้อผิดพลาดในการสร้าง Prompt');
    } finally {
      setProcessingStep('idle');
    }
  }, [uploadedImage, gender, selectedOutfit, selectedOutfitColor, selectedBackground, selectedLighting, selectedHairstyle, selectedHairColor, selectedPose, selectedMakeup, customDetails, aspectRatio]);

  const handleRenderFinal = useCallback(async () => {
    if (!uploadedImage) {
      toast.error('กรุณาอัปโหลดรูปภาพก่อน');
      return;
    }

    let promptToUse = aiPrompt;
    if (!promptToUse) {
      setProcessingStep('drafting');
      try {
        const draftResult = await draftPrompt({
          imageBase64: uploadedImage,
          gender,
          outfit: selectedOutfit?.value,
          outfitColor: selectedOutfitColor.value,
          background: selectedBackground.value,
          lighting: selectedLighting.value,
          hairstyle: selectedHairstyle?.value,
          hairColor: selectedHairColor.value,
          pose: selectedPose.value,
          makeup: selectedMakeup?.value,
          customDetails,
          aspectRatio: aspectRatio.value,
        });
        promptToUse = draftResult.prompt;
        setAiPrompt(promptToUse);
      } catch (error) {
        console.error('Draft prompt failed:', error);
        toast.error('เกิดข้อผิดพลาดในการสร้าง Prompt');
        setProcessingStep('idle');
        return;
      }
    }

    setProcessingStep('rendering');
    try {
      const result = await generatePortrait({
        imageBase64: uploadedImage,
        prompt: promptToUse,
      });
      
      setGeneratedImages(prev => [result.image, ...prev]);
      setCurrentPreview(result.image);
      toast.success('สร้างรูปภาพสำเร็จ!');
    } catch (error) {
      console.error('Generate portrait failed:', error);
      toast.error('เกิดข้อผิดพลาดในการสร้างรูปภาพ');
    } finally {
      setProcessingStep('idle');
    }
  }, [uploadedImage, aiPrompt, gender, selectedOutfit, selectedOutfitColor, selectedBackground, selectedLighting, selectedHairstyle, selectedHairColor, selectedPose, selectedMakeup, customDetails, aspectRatio]);


  const handleCopyPrompt = useCallback(() => {
    if (!aiPrompt) return;
    navigator.clipboard.writeText(aiPrompt);
    toast.success('คัดลอก Prompt แล้ว');
  }, [aiPrompt]);

  const outfits = getOutfitsByGender(gender);
  const hairstyles = getHairstylesByGender(gender);
  const makeups = getMakeupsByGender(gender);

  const getProcessingText = () => {
    switch (processingStep) {
      case 'analyzing': return 'กำลังวิเคราะห์รูปภาพ...';
      case 'drafting': return 'กำลังสร้าง Prompt...';
      case 'rendering': return 'กำลังสร้างรูปภาพ AI...';
      default: return '';
    }
  };

  return (
    <div className="h-full flex">
      {/* Left Sidebar - 380px Fixed */}
      <aside className="w-[380px] min-w-[380px] flex flex-col bg-zinc-900 border-r border-zinc-800 shadow-xl">
        {/* Scrollable Control Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">
          {/* Upload Section */}
          <div className="pro-card">
            <p className="section-label mb-2">Source Image</p>
            <ImageUploader
              onImageSelect={handleImageSelect}
              currentImage={uploadedImage}
              onClear={handleClearImage}
            />
          </div>

          {/* Style Library */}
          <div className="pro-card space-y-2">
            <div className="flex items-center justify-between">
              <p className="section-label mb-0">Style Presets</p>
              <button className="text-[10px] text-primary font-medium hover:underline">
                SAVE
              </button>
            </div>
            <StyleChips
              options={STYLE_CATEGORIES}
              selectedId={selectedCategory.id}
              onSelect={setSelectedCategory}
              columns={4}
            />
          </div>

          {/* Layer 1: Aspect Ratio */}
          <div className="pro-card">
            <StyleChips
              label="Aspect Ratio"
              options={ASPECT_RATIOS}
              selectedId={aspectRatio.id}
              onSelect={(opt) => setAspectRatio(opt)}
              columns={4}
            />
          </div>

          {/* Layer 2: Outfit */}
          <div className="pro-card space-y-3">
            <StyleChips
              label="Outfit"
              options={outfits}
              selectedId={selectedOutfit?.id || ''}
              onSelect={setSelectedOutfit}
              columns={3}
            />
            <StyleChips
              label="Outfit Color"
              options={OUTFIT_COLORS}
              selectedId={selectedOutfitColor.id}
              onSelect={setSelectedOutfitColor}
              columns={4}
            />
          </div>

          {/* Layer 3: Background */}
          <div className="pro-card space-y-3">
            <StyleChips
              label="Background - Studio"
              options={BACKGROUNDS_STUDIO}
              selectedId={selectedBackground.id}
              onSelect={setSelectedBackground}
              columns={3}
            />
            <StyleChips
              label="Background - Location"
              options={BACKGROUNDS_LOCATION}
              selectedId={selectedBackground.id}
              onSelect={setSelectedBackground}
              columns={3}
            />
            <StyleChips
              label="Background - Memorial"
              options={BACKGROUNDS_MEMORIAL}
              selectedId={selectedBackground.id}
              onSelect={setSelectedBackground}
              columns={3}
            />
          </div>

          {/* Layer 4: Lighting */}
          <div className="pro-card">
            <StyleChips
              label="Lighting"
              options={LIGHTINGS}
              selectedId={selectedLighting.id}
              onSelect={setSelectedLighting}
              columns={3}
            />
          </div>

          {/* Layer 5: Pose */}
          <div className="pro-card">
            <StyleChips
              label="Pose"
              options={POSES}
              selectedId={selectedPose.id}
              onSelect={setSelectedPose}
              columns={3}
            />
          </div>

          {/* Layer 6: Hair */}
          <div className="pro-card space-y-3">
            <StyleChips
              label="Hairstyle"
              options={hairstyles}
              selectedId={selectedHairstyle?.id || ''}
              onSelect={setSelectedHairstyle}
              columns={3}
            />
            <StyleChips
              label="Hair Color"
              options={HAIR_COLORS}
              selectedId={selectedHairColor.id}
              onSelect={setSelectedHairColor}
              columns={3}
            />
          </div>

          {/* Layer 7: Makeup */}
          <div className="pro-card">
            <StyleChips
              label="Makeup / Retouch"
              options={makeups}
              selectedId={selectedMakeup?.id || ''}
              onSelect={setSelectedMakeup}
              columns={3}
            />
          </div>

          {/* Custom Details */}
          <div className="pro-card">
            <p className="section-label mb-2">Custom Instructions</p>
            <textarea
              value={customDetails}
              onChange={(e) => setCustomDetails(e.target.value)}
              placeholder="คำสั่งพิเศษเพิ่มเติม..."
              className="pro-input w-full h-16 resize-none text-xs"
            />
          </div>

          {/* AI Prompt Output */}
          <div className="pro-card">
            <div className="flex items-center justify-between mb-2">
              <p className="section-label mb-0">AI Prompt</p>
              {aiPrompt && (
                <button
                  onClick={handleCopyPrompt}
                  className="text-[10px] text-primary font-medium hover:underline flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  COPY
                </button>
              )}
            </div>
            <div className="pro-pressed rounded-md p-2 max-h-24 overflow-y-auto">
              <p className="text-[11px] text-muted-foreground whitespace-pre-wrap leading-relaxed">
                {aiPrompt || 'Prompt will appear here...'}
              </p>
            </div>
          </div>
        </div>

        {/* Pinned Action Buttons */}
        <div className="p-5 bg-zinc-900 border-t border-zinc-800 space-y-3">
          <button
            onClick={handleAnalyzeAndDraft}
            disabled={!uploadedImage || processingStep !== 'idle'}
            className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-2 transition-all ${
              !uploadedImage || processingStep !== 'idle'
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700'
                : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700'
            }`}
          >
            <Wand2 className="w-4 h-4" />
            1. Analyze & Draft
          </button>
          
          <button
            onClick={handleRenderFinal}
            disabled={!uploadedImage || processingStep !== 'idle'}
            className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-wide flex items-center justify-center gap-2 transition-all transform active:scale-[0.98] ${
              !uploadedImage || processingStep !== 'idle'
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700'
                : 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 border border-primary/50'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            Generate Final Image
          </button>
        </div>
      </aside>

      {/* Right Workspace - Flex Grow */}
      <div className="flex-1 flex flex-col">
        <WorkspaceCanvas
          originalImage={uploadedImage}
          processedImage={generatedImages[0] || null}
          isProcessing={processingStep !== 'idle'}
          processingText={getProcessingText()}
        />
        
        {/* Thumbnail Strip */}
        {generatedImages.length > 0 && (
          <div className="h-20 min-h-20 border-t border-border bg-card/50 flex items-center px-4 gap-2 overflow-x-auto">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider mr-2">History</span>
            {generatedImages.slice(0, 8).map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPreview(img)}
                className={`h-14 w-14 rounded border-2 overflow-hidden flex-shrink-0 transition-all ${
                  currentPreview === img 
                    ? 'border-primary' 
                    : 'border-transparent hover:border-muted-foreground/50'
                }`}
              >
                <img 
                  src={img} 
                  alt={`Generated ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudioPanel;

