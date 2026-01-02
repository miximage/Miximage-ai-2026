import { Camera, Wrench, User, Edit3, Settings } from 'lucide-react';
import StudioPanel from '@/components/studio/StudioPanel';

const Index = () => {
  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-background">
      {/* Slim Header - 48px */}
      <header className="h-12 min-h-12 flex items-center justify-between px-4 border-b border-border bg-card">
        {/* Left - Branding */}
        <div className="flex items-center gap-3">
          <h1 className="text-sm font-bold tracking-tight text-foreground">
            MIX-IMAGE
          </h1>
          <span className="text-[10px] text-muted-foreground tracking-widest">
            2026
          </span>
        </div>

        {/* Center - Mode Tabs */}
        <div className="flex items-center gap-1">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-primary/15 text-primary">
            <Camera className="w-3.5 h-3.5" />
            Studio
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-muted-foreground hover:bg-secondary transition-colors" disabled>
            <Wrench className="w-3.5 h-3.5" />
            Repair
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-muted-foreground hover:bg-secondary transition-colors" disabled>
            <User className="w-3.5 h-3.5" />
            Headshot
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-muted-foreground hover:bg-secondary transition-colors" disabled>
            <Edit3 className="w-3.5 h-3.5" />
            Editor
          </button>
        </div>

        {/* Right - Settings */}
        <button className="p-2 rounded-md text-muted-foreground hover:bg-secondary transition-colors">
          <Settings className="w-4 h-4" />
        </button>
      </header>

      {/* Main Content - Fixed viewport */}
      <main className="flex-1 overflow-hidden">
        <StudioPanel />
      </main>
    </div>
  );
};

export default Index;

