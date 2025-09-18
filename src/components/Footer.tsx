import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ExternalLink } from 'lucide-react';
import { GlassCard, Button } from '@/components/ui';

export const Footer: React.FC = () => {
  const handleDonationClick = () => {
    window.open('https://donate.stripe.com/14A9AUdnp08i7Q8799gIo01', '_blank');
  };

  return (
    <footer className="mt-8 md:mt-12 pb-6 md:pb-8">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Donation Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-6 md:mb-8 flex justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <GlassCard className="p-4 md:p-6 relative overflow-hidden">
              {/* Animated background gradient */}
              <motion.div
                className="absolute inset-0 opacity-20"
                animate={{
                  background: [
                    "linear-gradient(45deg, #ff6b6b, #4ecdc4)",
                    "linear-gradient(45deg, #4ecdc4, #45b7d1)",
                    "linear-gradient(45deg, #45b7d1, #f9ca24)",
                    "linear-gradient(45deg, #f9ca24, #ff6b6b)"
                  ]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              <div className="flex flex-col sm:flex-row items-center gap-3 md:gap-4 text-center relative z-10">
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Heart className="w-6 h-6 text-pink-400" />
                </motion.div>
                
                <div className="flex-1 text-center">
                  <motion.h3 
                    className="text-white font-semibold mb-1 text-sm md:text-base"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    Support more products like this
                  </motion.h3>
                  <motion.p 
                    className="text-white/70 text-xs md:text-sm mb-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                  >
                    Help us create more useful tools for everyone
                  </motion.p>
                  
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <Button
                      variant="primary"
                      onClick={handleDonationClick}
                      size="sm"
                      className="flex items-center gap-2 mx-auto relative overflow-hidden group"
                    >
                      {/* Shimmer effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatDelay: 3,
                          ease: "easeInOut"
                        }}
                      />
                      
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ 
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <Heart className="w-4 h-4" />
                      </motion.div>
                      
                      <span className="relative z-10">Support Us</span>
                      
                      <motion.div
                        animate={{ x: [0, 2, 0] }}
                        transition={{ 
                          duration: 1,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </motion.div>
                    </Button>
                  </motion.div>
                </div>
              </div>
              
              {/* Floating particles */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-pink-400/30 rounded-full"
                  style={{
                    left: `${20 + i * 30}%`,
                    top: `${20 + i * 20}%`,
                  }}
                  animate={{
                    y: [-10, -20, -10],
                    opacity: [0.3, 0.7, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.5,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </GlassCard>
          </motion.div>
        </motion.div>

        {/* Footer Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-2 text-white/70">
            <p>Brought to you by</p>
            <a 
              href="https://rvacommons.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-300 hover:text-blue-200 underline transition-colors"
            >
              RVA Commons
            </a>
            <p>web hosting services</p>
            <ExternalLink className="w-4 h-4" />
          </div>
          
          <div className="text-white/60 text-sm">
            <p className="italic">
              ...and another spark escapes the{' '}
              <a 
                href="https://helionyx.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-purple-300 hover:text-purple-200 underline transition-colors"
              >
                Helionyx
              </a>{' '}
              vault of reimagination
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-white/60 text-sm">
            <a 
              href="mailto:qr@quickrelease.codes"
              className="text-green-300 hover:text-green-200 underline transition-colors"
            >
              Contact Support
            </a>
          </div>
          
          <div className="border-t border-white/20 pt-4">
            <p className="text-white/50 text-xs">
              Copyright © 2025{' '}
              <a 
                href="https://helionyx.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-purple-300 hover:text-purple-200 underline transition-colors"
              >
                Helionyx LLC
              </a>
              . All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
