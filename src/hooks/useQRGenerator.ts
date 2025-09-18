import { useState, useCallback, useEffect } from 'react';
import { generateQRCode, overlayLogo, validateQRText, getOptimalErrorCorrection, type QRConfig, type QRResult } from '@/lib/qr-generator';

// Re-export types for easier importing
export type { QRConfig, QRResult } from '@/lib/qr-generator';

interface UseQRGeneratorState {
  config: QRConfig;
  result: QRResult | null;
  isGenerating: boolean;
  error: string | null;
  hasLogo: boolean;
}

interface UseQRGeneratorActions {
  updateConfig: (updates: Partial<QRConfig>) => void;
  generateQR: () => Promise<void>;
  addLogo: (logoFile: File) => Promise<void>;
  removeLogo: () => void;
  reset: () => void;
}

type UseQRGeneratorReturn = UseQRGeneratorState & UseQRGeneratorActions;

const defaultConfig: QRConfig = {
  text: '',
  size: 1024,
  margin: 2,
  foregroundColor: '#000000',
  backgroundColor: '#FFFFFF',
  errorCorrectionLevel: 'M',
  logoSize: 0.2,
  roundedLogo: true,
};

export const useQRGenerator = (): UseQRGeneratorReturn => {
  const [config, setConfig] = useState<QRConfig>(defaultConfig);
  const [result, setResult] = useState<QRResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasLogo, setHasLogo] = useState(false);

  const updateConfig = useCallback((updates: Partial<QRConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
    setError(null);
  }, []);

  const generateQR = useCallback(async () => {
    if (!config.text.trim()) {
      // Don't set error, just return silently
      return;
    }

    const validation = validateQRText(config.text);
    if (!validation.isValid) {
      setError(validation.error || 'Invalid text');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      // Auto-adjust error correction based on text length
      const optimalErrorCorrection = getOptimalErrorCorrection(config.text.length);
      const configWithOptimalEC = {
        ...config,
        errorCorrectionLevel: config.errorCorrectionLevel || optimalErrorCorrection
      };

      const qrResult = await generateQRCode(config.text, configWithOptimalEC);
      setResult(qrResult);
    } catch (err) {
      console.error('QR generation error:', err);
      setError(err instanceof Error ? err.message : 'Failed to generate QR code');
      setResult(null);
    } finally {
      setIsGenerating(false);
    }
  }, [config]);

  const addLogo = useCallback(async (logoFile: File) => {
    if (!result?.pngDataUrl) {
      setError('Please generate a QR code first');
      return;
    }

    // Validate file type
    if (!logoFile.type.startsWith('image/')) {
      setError('Please select a valid image file');
      return;
    }

    // Validate file size (max 5MB)
    if (logoFile.size > 5 * 1024 * 1024) {
      setError('Logo file is too large (max 5MB)');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const logoDataUrl = await overlayLogo(
        result.pngDataUrl,
        logoFile,
        config.logoSize || 0.2,
        config.roundedLogo || true
      );

      setResult(prev => prev ? {
        ...prev,
        pngDataUrl: logoDataUrl
      } : null);
      
      setConfig(prev => ({ ...prev, logoFile }));
      setHasLogo(true);
    } catch (err) {
      console.error('Logo overlay error:', err);
      setError(err instanceof Error ? err.message : 'Failed to add logo');
    } finally {
      setIsGenerating(false);
    }
  }, [result, config.logoSize, config.roundedLogo]);

  const removeLogo = useCallback(async () => {
    if (!config.text.trim()) return;

    setIsGenerating(true);
    setError(null);

    try {
      // Regenerate QR code without logo
      const qrResult = await generateQRCode(config.text, config);
      setResult(qrResult);
      setConfig(prev => ({ ...prev, logoFile: undefined }));
      setHasLogo(false);
    } catch (err) {
      console.error('QR regeneration error:', err);
      setError(err instanceof Error ? err.message : 'Failed to remove logo');
    } finally {
      setIsGenerating(false);
    }
  }, [config]);

  const reset = useCallback(() => {
    setConfig({ ...defaultConfig });
    setResult(null);
    setError(null);
    setHasLogo(false);
    setIsGenerating(false);
    // Clear any file inputs or logo data
    const logoInputs = document.querySelectorAll('input[type="file"]');
    logoInputs.forEach((input: any) => {
      input.value = '';
    });
  }, []);

  // Auto-generate QR code when text changes (with debounce)
  useEffect(() => {
    if (!config.text.trim()) {
      setResult(null);
      setError(null);
      return;
    }

    const timeoutId = setTimeout(() => {
      generateQR();
    }, 500); // 500ms debounce

    return () => clearTimeout(timeoutId);
  }, [config.text, config.size, config.margin, config.foregroundColor, config.backgroundColor, config.errorCorrectionLevel]);

  return {
    config,
    result,
    isGenerating,
    error,
    hasLogo,
    updateConfig,
    generateQR,
    addLogo,
    removeLogo,
    reset,
  };
};