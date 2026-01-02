import { useState } from 'react';
import { Loader2, Grid3X3, Eye, Download, Layers } from 'lucide-react';

interface WorkspaceCanvasProps {
  originalImage: string | null;
  processedImage: string | null;
  isProcessing?: boolean;
  processingText?: string;
}

const WorkspaceCanvas = ({ 
  originalImage, 
  processedImage, 
  isProcessing, 
  processingText 
}: WorkspaceCanvasProps) => {
  const [showGuideGrid, setShowGuideGrid] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);

  const displayImage = showOriginal ? originalImage : (processedImage || originalImage);

  const handleDownload = () => {
    if (!processedImage) return;
    const link = document.createElement('a');
    link.href = processedImage;
    link.download = `miximage_master_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="h-full w-full relative flex items-center justify-center group">
      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', 
          backgroundSize: '20px 20px' 
        }}
      />

      {/* Top Floating Toolbar (QC Tools) */}
      {originalImage && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-zinc-900/90 backdrop-blur-md border border-zinc-700/50 p-1.5 rounded-full shadow-2xl z-20 transition-all opacity-0 group-hover:opacity-100 translate-y-[-10px] group-hover:translate-y-4">
          <button 
            onClick={() => setShowGuideGrid(!showGuideGrid)}
            className={`p-2.5 rounded-full transition-all ${
              showGuideGrid 
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30' 
                : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
            }`}
            title="Toggle ID Photo Grid"
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <div className="w-px h-5 bg-zinc-700 mx-1" />
          <button 
            onMouseDown={() => setShowOriginal(true)}
            onMouseUp={() => setShowOriginal(false)}
            onMouseLeave={() => setShowOriginal(false)}
            className={`px-4 py-2 rounded-full text-[10px] font-black uppercase transition-all flex items-center gap-2 ${
              showOriginal 
                ? 'bg-primary text-primary-foreground shadow-lg' 
                : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
            }`}
          >
            <Eye className="w-3 h-3" />
            {showOriginal ? 'Reviewing Source' : 'Compare'}
          </button>
        </div>
      )}

      {/* Main Content */}
      {isProcessing ? (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-30">
          <div className="text-center bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-2xl">
            <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
            <p className="text-xs font-black text-white tracking-widest uppercase mb-1">Processing AI</p>
            <p className="text-[10px] text-zinc-500">{processingText || 'Optimizing details & lighting...'}</p>
          </div>
        </div>
      ) : displayImage ? (
        <>
          {/* Main Canvas Area */}
          <div className="relative max-h-full max-w-full aspect-[2/3] shadow-2xl shadow-black/80 select-none ring-1 ring-zinc-800">
            <img 
              src={displayImage} 
              alt="Workspace" 
              className="max-h-full max-w-full object-contain bg-zinc-800 block"
              style={{ maxHeight: 'calc(100vh - 120px)' }}
            />

            {/* Guide Grid Overlay (QC Lines) */}
            {showGuideGrid && (
              <div className="absolute inset-0 pointer-events-none z-10 border-[3px] border-primary/30">
                {/* Vertical Center */}
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-primary/50 shadow-[0_0_2px_rgba(99,102,241,0.8)]" />
                
                {/* Horizontal Guides (Standard ID Photo Ratios) */}
                <div className="absolute top-[18%] left-0 right-0 h-px bg-yellow-400/60 border-t border-dashed border-yellow-400/60">
                  <span className="absolute right-1 -top-3 text-[8px] font-black text-yellow-400 uppercase tracking-wider bg-black/50 px-1 rounded">Head Top</span>
                </div>
                <div className="absolute top-[38%] left-0 right-0 h-px bg-cyan-400/60 shadow-[0_0_2px_rgba(34,211,238,0.8)]">
                  <span className="absolute right-1 -top-3 text-[8px] font-black text-cyan-400 uppercase tracking-wider bg-black/50 px-1 rounded">Eye Level</span>
                </div>
                <div className="absolute top-[55%] left-0 right-0 h-px bg-pink-500/60 border-t border-dashed border-pink-500/60">
                  <span className="absolute right-1 -top-3 text-[8px] font-black text-pink-500 uppercase tracking-wider bg-black/50 px-1 rounded">Chin / Shoulder</span>
                </div>
              </div>
            )}
          </div>

          {/* Download Button (Floating Bottom Right) */}
          {processedImage && (
            <div className="absolute bottom-10 right-10 flex flex-col gap-2 z-30">
              <button 
                onClick={handleDownload}
                className="w-14 h-14 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/40 transition-all hover:scale-110 hover:-translate-y-1 group/btn"
                title="Download Master File"
              >
                <Download className="w-6 h-6 group-hover/btn:animate-bounce" />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="h-full flex flex-col items-center justify-center text-zinc-500 p-8 border-2 border-dashed border-zinc-800 rounded-3xl bg-zinc-900/20">
          <div className="w-20 h-20 bg-zinc-800/50 rounded-full flex items-center justify-center mb-6 shadow-inner">
            <Layers className="w-8 h-8 opacity-40" />
          </div>
          <p className="text-sm font-bold uppercase tracking-wide">No Signal Input</p>
          <p className="text-xs opacity-50 mt-2">Upload a photo to initialize the studio workspace</p>
        </div>
      )}
    </div>
  );
};

export default WorkspaceCanvas;
