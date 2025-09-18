import QRCode from 'qrcode';

export interface QRConfig {
  text: string;
  size: number; // 256-2048
  margin: number; // 0-10
  foregroundColor: string; // hex color
  backgroundColor: string; // hex color
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  logoFile?: File;
  logoDataUrl?: string;
  logoSize?: number; // 0.1-0.4
  logoScale?: number; // 0.1-0.3 (legacy)
  roundedLogo?: boolean;
}

export interface QRResult {
  pngDataUrl: string;
  svgString: string;
}

/**
 * Generate QR code in both PNG and SVG formats
 */
export const generateQRCode = async (text: string, config: Partial<QRConfig> = {}): Promise<QRResult> => {
  const qrOptions = {
    width: config.size || 1024,
    margin: config.margin || 2,
    color: {
      dark: config.foregroundColor || '#000000',
      light: config.backgroundColor || '#FFFFFF'
    },
    errorCorrectionLevel: config.errorCorrectionLevel || 'M' as const
  };

  try {
    // Generate PNG data URL
    const pngDataUrl = await QRCode.toDataURL(text, qrOptions);
    
    // Generate SVG string
    const svgString = await QRCode.toString(text, {
      ...qrOptions,
      type: 'svg'
    });

    return { pngDataUrl, svgString };
  } catch (error) {
    console.error('QR Code generation failed:', error);
    throw new Error('Failed to generate QR code');
  }
};

/**
 * Overlay a logo on the QR code
 */
export const overlayLogo = async (
  qrDataUrl: string, 
  logoFile: File, 
  scale: number = 0.2,
  rounded: boolean = true
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      reject(new Error('Canvas context not available'));
      return;
    }

    // Load QR code image
    const qrImage = new Image();
    qrImage.crossOrigin = 'anonymous';
    
    qrImage.onload = () => {
      canvas.width = qrImage.width;
      canvas.height = qrImage.height;
      
      // Draw QR code
      ctx.drawImage(qrImage, 0, 0);
      
      // Load and draw logo
      const logoImage = new Image();
      const reader = new FileReader();
      
      reader.onload = (e) => {
        if (!e.target?.result) {
          reject(new Error('Failed to read logo file'));
          return;
        }
        
        logoImage.onload = () => {
          const logoSize = Math.min(canvas.width, canvas.height) * scale;
          const x = (canvas.width - logoSize) / 2;
          const y = (canvas.height - logoSize) / 2;
          
          if (rounded) {
            // Create rounded rectangle clipping path
            const radius = logoSize * 0.1;
            ctx.save();
            ctx.beginPath();
            ctx.roundRect(x, y, logoSize, logoSize, radius);
            ctx.clip();
          }
          
          // Draw logo
          ctx.drawImage(logoImage, x, y, logoSize, logoSize);
          
          if (rounded) {
            ctx.restore();
          }
          
          resolve(canvas.toDataURL('image/png'));
        };
        
        logoImage.onerror = () => {
          reject(new Error('Failed to load logo image'));
        };
        
        logoImage.src = e.target.result as string;
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read logo file'));
      };
      
      reader.readAsDataURL(logoFile);
    };
    
    qrImage.onerror = () => {
      reject(new Error('Failed to load QR code image'));
    };
    
    qrImage.src = qrDataUrl;
  });
};

/**
 * Download a data URL as a file
 */
export const downloadDataUrl = (dataUrl: string, filename: string): void => {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Convert data URL to canvas for further manipulation
 */
export const dataUrlToCanvas = (dataUrl: string): Promise<HTMLCanvasElement> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      reject(new Error('Canvas context not available'));
      return;
    }
    
    const image = new Image();
    image.onload = () => {
      canvas.width = image.width;
      canvas.height = image.height;
      ctx.drawImage(image, 0, 0);
      resolve(canvas);
    };
    
    image.onerror = () => {
      reject(new Error('Failed to load image'));
    };
    
    image.src = dataUrl;
  });
};

/**
 * Validate QR code text input
 */
export const validateQRText = (text: string): { isValid: boolean; error?: string } => {
  if (!text.trim()) {
    return { isValid: false, error: 'Text cannot be empty' };
  }
  
  if (text.length > 4296) {
    return { isValid: false, error: 'Text is too long (max 4296 characters)' };
  }
  
  return { isValid: true };
};

/**
 * Get optimal error correction level based on text length
 */
export const getOptimalErrorCorrection = (textLength: number): 'L' | 'M' | 'Q' | 'H' => {
  if (textLength < 100) return 'H'; // High for short text
  if (textLength < 500) return 'Q'; // Quartile for medium text
  if (textLength < 1000) return 'M'; // Medium for longer text
  return 'L'; // Low for very long text
};