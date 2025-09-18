import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lightbulb } from 'lucide-react';
import { GlassCard } from '@/components/ui';

interface QRTip {
  id: string;
  title: string;
  content: string;
  category: 'content' | 'design' | 'technical' | 'usage' | 'history';
}

const QR_TIPS: QRTip[] = [
  {
    id: 'short-urls',
    title: 'Keep URLs Short',
    content: 'Shorter URLs create simpler QR codes with fewer modules, making them easier to scan and more reliable.',
    category: 'content'
  },
  {
    id: 'error-correction',
    title: 'Use Higher Error Correction',
    content: 'Higher error correction levels (M or H) make your QR codes more resilient to damage and scanning issues.',
    category: 'technical'
  },
  {
    id: 'contrast',
    title: 'Maintain High Contrast',
    content: 'Dark foreground on light background works best. Avoid low contrast color combinations.',
    category: 'design'
  },
  {
    id: 'size-matters',
    title: 'Size Appropriately',
    content: 'QR codes should be at least 2x2 cm (0.8x0.8 inches) for reliable scanning from normal distances.',
    category: 'usage'
  },
  {
    id: 'test-before-printing',
    title: 'Test Before Printing',
    content: 'Always test your QR code with multiple devices and scanning apps before mass production.',
    category: 'usage'
  },
  {
    id: 'logo-placement',
    title: 'Center Your Logo',
    content: 'Place logos in the center and keep them under 20% of the total QR code area for best results.',
    category: 'design'
  },
  {
    id: 'avoid-distortion',
    title: 'Avoid Distortion',
    content: 'Never stretch or skew QR codes. Always maintain the square aspect ratio for proper scanning.',
    category: 'technical'
  },
  {
    id: 'plain-text-tips',
    title: 'Optimize Text Content',
    content: 'Use uppercase letters for better compression. Avoid special characters when possible.',
    category: 'content'
  },
  {
    id: 'quiet-zone',
    title: 'Respect the Quiet Zone',
    content: 'Always leave white space around your QR code. The quiet zone should be at least 4 modules wide.',
    category: 'technical'
  },
  {
    id: 'mobile-friendly',
    title: 'Think Mobile-First',
    content: 'Most people scan QR codes with phones. Ensure your linked content is mobile-optimized.',
    category: 'usage'
  },
  {
    id: 'denso-wave-origin',
    title: 'Born from Auto Industry',
    content: 'QR codes were invented in 1994 by Denso Wave for tracking automotive parts in Toyota factories.',
    category: 'history'
  },
  {
    id: 'masahiro-hara',
    title: 'Meet the Inventor',
    content: 'Masahiro Hara created QR codes because barcodes could only hold 20 alphanumeric characters.',
    category: 'history'
  },
  {
    id: 'quick-response',
    title: 'Why "Quick Response"?',
    content: 'QR stands for "Quick Response" - they were designed to be decoded faster than traditional barcodes.',
    category: 'history'
  },
  {
    id: 'free-patent',
    title: 'Free for Everyone',
    content: 'Denso Wave chose not to exercise their patent rights, making QR codes free for public use.',
    category: 'history'
  },
  {
    id: 'japan-adoption',
    title: 'Japan Led the Way',
    content: 'QR codes became popular in Japan in the early 2000s, especially for mobile payments and marketing.',
    category: 'history'
  },
  {
    id: 'covid-boost',
    title: 'Pandemic Revival',
    content: 'COVID-19 made QR codes mainstream worldwide for contactless menus, payments, and health passes.',
    category: 'history'
  },
  {
    id: 'data-capacity',
    title: 'Massive Storage',
    content: 'QR codes can store up to 4,296 alphanumeric characters - 200x more than traditional barcodes.',
    category: 'technical'
  },
  {
    id: 'version-sizes',
    title: 'Understanding Versions',
    content: 'QR codes come in 40 versions (sizes), from 21x21 modules (Version 1) to 177x177 modules (Version 40).',
    category: 'technical'
  },
  {
    id: 'finder-patterns',
    title: 'Corner Square Magic',
    content: 'The three corner squares are finder patterns that help scanners locate and orient the QR code.',
    category: 'technical'
  },
  {
    id: 'reed-solomon',
    title: 'Error Correction Genius',
    content: 'QR codes use Reed-Solomon error correction, allowing up to 30% damage while remaining scannable.',
    category: 'technical'
  },
  {
    id: 'mask-patterns',
    title: 'Hidden Optimization',
    content: 'QR codes use mask patterns to balance dark and light modules for optimal scanning performance.',
    category: 'technical'
  },
  {
    id: 'color-creativity',
    title: 'Beyond Black & White',
    content: 'Use creative colors but maintain 3:1 contrast ratio. Gradient fills can work if contrast is preserved.',
    category: 'design'
  },
  {
    id: 'artistic-integration',
    title: 'Artistic QR Codes',
    content: 'Integrate QR codes into artwork or designs, but keep data areas readable and finder patterns clear.',
    category: 'design'
  },
  {
    id: 'rounded-corners',
    title: 'Corner Styling',
    content: 'Slightly rounded corners on individual modules can improve aesthetics without affecting scannability.',
    category: 'design'
  },
  {
    id: 'background-textures',
    title: 'Background Considerations',
    content: 'Subtle background textures are OK, but avoid busy patterns that interfere with module detection.',
    category: 'design'
  },
  {
    id: 'vcard-optimization',
    title: 'vCard Best Practices',
    content: 'For contact cards, include only essential info. Full vCards can create complex, hard-to-scan codes.',
    category: 'content'
  },
  {
    id: 'wifi-security',
    title: 'WiFi QR Security',
    content: 'WiFi QR codes expose passwords in plain text. Consider guest networks for public QR codes.',
    category: 'content'
  },
  {
    id: 'url-shortening',
    title: 'Smart URL Shortening',
    content: 'Use branded short URLs for better trust and simpler QR codes. Avoid suspicious link shorteners.',
    category: 'content'
  },
  {
    id: 'batch-generation',
    title: 'Batch Processing',
    content: 'For multiple QR codes, maintain consistent sizing, error correction, and design elements.',
    category: 'usage'
  },
  {
    id: 'print-materials',
    title: 'Material Matters',
    content: 'Glossy surfaces can cause glare. Matte finishes and anti-reflective coatings improve scanning.',
    category: 'usage'
  },
  {
    id: 'outdoor-durability',
    title: 'Weather Resistance',
    content: 'For outdoor use, consider UV-resistant inks and weatherproof materials to prevent fading.',
    category: 'usage'
  }
];

export const Qruze: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTip, setCurrentTip] = useState<QRTip>(() => {
    // Initialize with a random tip
    return QR_TIPS[Math.floor(Math.random() * QR_TIPS.length)];
  });

  const getRandomTip = () => {
    let newTip;
    do {
      newTip = QR_TIPS[Math.floor(Math.random() * QR_TIPS.length)];
    } while (newTip.id === currentTip.id && QR_TIPS.length > 1); // Avoid showing the same tip twice in a row
    setCurrentTip(newTip);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'content': return 'text-blue-400';
      case 'design': return 'text-purple-400';
      case 'technical': return 'text-green-400';
      case 'usage': return 'text-orange-400';
      case 'history': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <>
      {/* Qruze Avatar */}
      <motion.div
        className="fixed bottom-6 left-6 z-40 cursor-pointer"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 20,
          delay: 1 
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="relative">
          <img 
            src="/qrdude.png" 
            alt="Qruze - QR Code Assistant" 
            className="w-16 h-16 rounded-full shadow-lg border-2 border-white/20"
          />
          <motion.div
            className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Lightbulb className="w-3 h-3 text-white" />
          </motion.div>
        </div>
      </motion.div>

      {/* Tips Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 left-6 z-50 w-80"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <GlassCard className="p-4 backdrop-blur-md bg-white/10 border border-white/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <img 
                    src="/qrdude.png" 
                    alt="Qruze" 
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <h3 className="text-white font-semibold text-sm">Qruze Tips</h3>
                    <p className="text-white/60 text-xs">
                      QR Code Wisdom
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full bg-white/10 ${getCategoryColor(currentTip.category)}`}>
                    {currentTip.category.toUpperCase()}
                  </span>
                </div>

                <div>
                  <h4 className="text-white font-medium text-sm mb-1">
                    {currentTip.title}
                  </h4>
                  <p className="text-white/80 text-xs leading-relaxed">
                    {currentTip.content}
                  </p>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={getRandomTip}
                    className="flex-1 px-3 py-2 text-xs bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg transition-colors"
                  >
                    New Tip
                  </button>
                  <button
                    onClick={getRandomTip}
                    className="flex-1 px-3 py-2 text-xs bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                  >
                    Another!
                  </button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Qruze;
