import { supabase } from '@/integrations/supabase/client';

export interface AnalyzePhotoResult {
  gender: 'male' | 'female';
  confidence: number;
}

export interface DraftPromptParams {
  imageBase64: string;
  gender: 'male' | 'female';
  outfit?: string;
  outfitColor?: string;
  background?: string;
  lighting?: string;
  hairstyle?: string;
  hairColor?: string;
  pose?: string;
  makeup?: string;
  customDetails?: string;
  aspectRatio?: string;
}

export interface DraftPromptResult {
  prompt: string;
}

export interface GeneratePortraitParams {
  imageBase64: string;
  prompt: string;
}

export interface GeneratePortraitResult {
  image: string;
  message?: string;
}

// Analyze photo to detect gender
export async function analyzePhoto(imageBase64: string): Promise<AnalyzePhotoResult> {
  const { data, error } = await supabase.functions.invoke('analyze-photo', {
    body: { imageBase64 }
  });

  if (error) {
    console.error('analyzePhoto error:', error);
    throw new Error(error.message || 'Failed to analyze photo');
  }

  if (data.error) {
    throw new Error(data.error);
  }

  return data as AnalyzePhotoResult;
}

// Draft AI prompt based on selected styles
export async function draftPrompt(params: DraftPromptParams): Promise<DraftPromptResult> {
  const { data, error } = await supabase.functions.invoke('draft-prompt', {
    body: params
  });

  if (error) {
    console.error('draftPrompt error:', error);
    throw new Error(error.message || 'Failed to draft prompt');
  }

  if (data.error) {
    throw new Error(data.error);
  }

  return data as DraftPromptResult;
}

// Generate final portrait with AI
export async function generatePortrait(params: GeneratePortraitParams): Promise<GeneratePortraitResult> {
  const { data, error } = await supabase.functions.invoke('generate-portrait', {
    body: params
  });

  if (error) {
    console.error('generatePortrait error:', error);
    throw new Error(error.message || 'Failed to generate portrait');
  }

  if (data.error) {
    throw new Error(data.error);
  }

  return data as GeneratePortraitResult;
}

// Convert file to base64
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
}
