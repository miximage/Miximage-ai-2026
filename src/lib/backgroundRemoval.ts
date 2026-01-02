import { pipeline, env } from '@huggingface/transformers';

// Configure transformers.js to always download models
env.allowLocalModels = false;
env.useBrowserCache = true;

const MAX_IMAGE_DIMENSION = 1024;

let segmenterInstance: any = null;

function resizeImageIfNeeded(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, image: HTMLImageElement) {
  let width = image.naturalWidth;
  let height = image.naturalHeight;

  if (width > MAX_IMAGE_DIMENSION || height > MAX_IMAGE_DIMENSION) {
    if (width > height) {
      height = Math.round((height * MAX_IMAGE_DIMENSION) / width);
      width = MAX_IMAGE_DIMENSION;
    } else {
      width = Math.round((width * MAX_IMAGE_DIMENSION) / height);
      height = MAX_IMAGE_DIMENSION;
    }

    canvas.width = width;
    canvas.height = height;
    ctx.drawImage(image, 0, 0, width, height);
    return true;
  }

  canvas.width = width;
  canvas.height = height;
  ctx.drawImage(image, 0, 0);
  return false;
}

export const removeBackground = async (
  imageElement: HTMLImageElement,
  onProgress?: (progress: number) => void
): Promise<Blob> => {
  try {
    console.log('Starting background removal process...');
    
    onProgress?.(10);
    
    if (!segmenterInstance) {
      console.log('Loading segmentation model...');
      segmenterInstance = await pipeline(
        'image-segmentation', 
        'Xenova/segformer-b0-finetuned-ade-512-512',
        { device: 'webgpu' }
      );
    }
    
    onProgress?.(40);
    
    // Convert HTMLImageElement to canvas
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) throw new Error('Could not get canvas context');
    
    // Resize image if needed and draw it to canvas
    const wasResized = resizeImageIfNeeded(canvas, ctx, imageElement);
    console.log(`Image ${wasResized ? 'was' : 'was not'} resized. Final dimensions: ${canvas.width}x${canvas.height}`);
    
    // Get image data as base64
    const imageData = canvas.toDataURL('image/jpeg', 0.8);
    console.log('Image converted to base64');
    
    onProgress?.(60);
    
    // Process the image with the segmentation model
    console.log('Processing with segmentation model...');
    const result = await segmenterInstance(imageData);
    
    console.log('Segmentation result:', result);
    
    onProgress?.(80);
    
    if (!result || !Array.isArray(result) || result.length === 0) {
      throw new Error('Invalid segmentation result');
    }
    
    // Find the person/human segment from the results
    // The model returns multiple segments, we need to find the one that represents a person
    let personMask: any = null;
    
    for (const segment of result) {
      const label = segment.label?.toLowerCase() || '';
      // Look for person-related labels
      if (label.includes('person') || label.includes('human') || label.includes('people')) {
        personMask = segment;
        break;
      }
    }
    
    // If no person found, try to find the largest non-background segment
    if (!personMask) {
      console.log('No person segment found, looking for largest segment...');
      // Skip segments that are likely background
      const backgroundLabels = ['wall', 'floor', 'ceiling', 'sky', 'building', 'ground', 'road', 'grass'];
      
      for (const segment of result) {
        const label = segment.label?.toLowerCase() || '';
        const isBackground = backgroundLabels.some(bg => label.includes(bg));
        if (!isBackground && segment.mask) {
          personMask = segment;
          break;
        }
      }
    }
    
    // Fallback to first segment with mask
    if (!personMask) {
      personMask = result.find((seg: any) => seg.mask);
    }
    
    if (!personMask || !personMask.mask) {
      throw new Error('No valid mask found in segmentation result');
    }
    
    console.log('Using segment:', personMask.label);
    
    // Create a new canvas for the masked image
    const outputCanvas = document.createElement('canvas');
    outputCanvas.width = canvas.width;
    outputCanvas.height = canvas.height;
    const outputCtx = outputCanvas.getContext('2d');
    
    if (!outputCtx) throw new Error('Could not get output canvas context');
    
    // Draw original image
    outputCtx.drawImage(canvas, 0, 0);
    
    // Apply the mask
    const outputImageData = outputCtx.getImageData(
      0, 0,
      outputCanvas.width,
      outputCanvas.height
    );
    const data = outputImageData.data;
    
    const maskData = personMask.mask.data;
    const maskWidth = personMask.mask.width;
    const maskHeight = personMask.mask.height;
    
    // Handle case where mask dimensions might differ from canvas
    const scaleX = maskWidth / outputCanvas.width;
    const scaleY = maskHeight / outputCanvas.height;
    
    // Apply mask to alpha channel
    for (let y = 0; y < outputCanvas.height; y++) {
      for (let x = 0; x < outputCanvas.width; x++) {
        const canvasIdx = (y * outputCanvas.width + x);
        const maskX = Math.floor(x * scaleX);
        const maskY = Math.floor(y * scaleY);
        const maskIdx = maskY * maskWidth + maskX;
        
        // Get mask value (0-1 float typically)
        let maskValue = maskData[maskIdx];
        
        // Normalize to 0-255
        if (maskValue <= 1) {
          maskValue = maskValue * 255;
        }
        
        // Apply to alpha channel (mask value = foreground/person)
        data[canvasIdx * 4 + 3] = Math.round(maskValue);
      }
    }
    
    outputCtx.putImageData(outputImageData, 0, 0);
    console.log('Mask applied successfully');
    
    onProgress?.(100);
    
    // Convert canvas to blob
    return new Promise((resolve, reject) => {
      outputCanvas.toBlob(
        (blob) => {
          if (blob) {
            console.log('Successfully created final blob');
            resolve(blob);
          } else {
            reject(new Error('Failed to create blob'));
          }
        },
        'image/png',
        1.0
      );
    });
  } catch (error) {
    console.error('Error removing background:', error);
    throw error;
  }
};

export const loadImage = (file: Blob): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
};

export const applyBackgroundColor = (
  imageElement: HTMLImageElement,
  backgroundColor: string
): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      reject(new Error('Could not get canvas context'));
      return;
    }
    
    canvas.width = imageElement.naturalWidth || imageElement.width;
    canvas.height = imageElement.naturalHeight || imageElement.height;
    
    // Fill background color
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw image on top
    ctx.drawImage(imageElement, 0, 0);
    
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Failed to create blob'));
        }
      },
      'image/png',
      1.0
    );
  });
};
