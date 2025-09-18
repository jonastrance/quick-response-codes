import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Zap, Users, BarChart3, Code, Download, Palette, Clock, Shield } from 'lucide-react';
import { GlassCard, Button } from '@/components/ui';

interface AdvancedFeaturesProps {
  onBack: () => void;
}

const ADVANCED_FEATURES = [
  {
    id: 'batch',
    icon: Download,
    title: 'Batch QR Generation',
    description: 'Generate hundreds of QR codes at once from CSV files or bulk text input.',
    status: 'Coming Soon',
    features: [
      'CSV file import',
      'Bulk text processing',
      'Batch download as ZIP',
      'Custom naming patterns',
      'Progress tracking'
    ]
  },
  {
    id: 'error-correction',
    icon: Shield,
    title: 'Advanced Error Correction',
    description: 'Fine-tune error correction levels for optimal QR code performance.',
    status: 'In Development',
    features: [
      'Multiple error correction levels (L, M, Q, H)',
      'Automatic level optimization',
      'Custom recovery settings',
      'Logo-friendly configurations',
      'Size vs. reliability balance'
    ]
  },
  {
    id: 'templates',
    icon: Palette,
    title: 'Custom Templates',
    description: 'Create and save custom design templates for consistent branding.',
    status: 'In Development',
    features: [
      'Save design presets',
      'Brand template library',
      'Team template sharing',
      'Advanced styling options',
      'Template marketplace'
    ]
  },
  {
    id: 'api',
    icon: Code,
    title: 'Developer API',
    description: 'Integrate QR code generation directly into your applications.',
    status: 'Planned',
    features: [
      'RESTful API endpoints',
      'Authentication & rate limiting',
      'Webhook notifications',
      'SDK libraries',
      'Comprehensive documentation'
    ]
  },
  {
    id: 'analytics',
    icon: BarChart3,
    title: 'Analytics & Tracking',
    description: 'Track QR code usage, scans, and performance metrics.',
    status: 'Researching',
    features: [
      'Scan analytics dashboard',
      'Geographic tracking',
      'Time-based insights',
      'A/B testing tools',
      'Export reports'
    ]
  },
  {
    id: 'collaboration',
    icon: Users,
    title: 'Team Collaboration',
    description: 'Work together with team members on QR code projects.',
    status: 'Planned',
    features: [
      'Team workspaces',
      'Permission management',
      'Shared template library',
      'Version control',
      'Comment system'
    ]
  },
  {
    id: 'automation',
    icon: Zap,
    title: 'Smart Automation',
    description: 'Automate QR code generation with triggers and workflows.',
    status: 'Concept',
    features: [
      'Scheduled generation',
      'Event-triggered creation',
      'Integration with Zapier',
      'Workflow builder',
      'Automated distribution'
    ]
  },
  {
    id: 'security',
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Advanced security features for enterprise deployments.',
    status: 'Planned',
    features: [
      'SSO integration',
      'Data encryption',
      'Audit logs',
      'Compliance reporting',
      'Private cloud deployment'
    ]
  },
  {
    id: 'scheduling',
    icon: Clock,
    title: 'Time-based Features',
    description: 'QR codes that change content based on time or conditions.',
    status: 'Concept',
    features: [
      'Dynamic content switching',
      'Expiration dates',
      'Time zone support',
      'Conditional redirects',
      'Event scheduling'
    ]
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'In Development':
      return 'text-blue-400 bg-blue-500/20 border-blue-500/30';
    case 'Coming Soon':
      return 'text-green-400 bg-green-500/20 border-green-500/30';
    case 'Planned':
      return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
    case 'Researching':
      return 'text-purple-400 bg-purple-500/20 border-purple-500/30';
    case 'Concept':
      return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
    default:
      return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
  }
};

export const AdvancedFeatures: React.FC<AdvancedFeaturesProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="secondary"
            onClick={onBack}
            className="flex items-center gap-2 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to QR Generator
          </Button>
          
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Advanced Features
            </h1>
            <p className="text-white/80 text-lg max-w-3xl mx-auto">
              Explore our roadmap of powerful features designed to take your QR code experience to the next level.
              These advanced capabilities are currently in development.
            </p>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANCED_FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-6 h-full hover:bg-white/10 transition-all duration-300">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/10 rounded-lg">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">
                            {feature.title}
                          </h3>
                        </div>
                      </div>
                      
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(feature.status)}`}>
                        {feature.status}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-white/70 text-sm">
                      {feature.description}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-white">Planned Features:</h4>
                      <ul className="space-y-1">
                        {feature.features.map((feat, idx) => (
                          <li key={idx} className="text-xs text-white/60 flex items-center gap-2">
                            <div className="w-1 h-1 bg-white/40 rounded-full" />
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Button */}
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled
                      className="w-full opacity-50 cursor-not-allowed"
                    >
                      {feature.status === 'In Development' ? 'In Development' : 'Coming Soon'}
                    </Button>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <GlassCard className="p-8 text-center">
            <h2 className="text-2xl font-semibold text-white mb-4">
              Want to Stay Updated?
            </h2>
            <p className="text-white/70 mb-6 max-w-2xl mx-auto">
              We're actively developing these features and would love your feedback! 
              Let us know which features you're most excited about.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
                onClick={() => window.open('mailto:feedback@quickrelease.codes?subject=Advanced Features Feedback', '_blank')}
                className="flex items-center gap-2"
              >
                Share Feedback
              </Button>
              <Button
                variant="secondary"
                onClick={() => window.open('https://github.com/helionyx/qr-generator/discussions', '_blank')}
                className="flex items-center gap-2"
              >
                Join Discussion
              </Button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Development Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-8"
        >
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4 text-center">
              Development Timeline
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div className="space-y-2">
                <div className="text-blue-400 font-semibold">Q3 2025</div>
                <div className="text-xs text-white/60">Custom Templates & Batch Generation</div>
              </div>
              <div className="space-y-2">
                <div className="text-green-400 font-semibold">Q4 2025</div>
                <div className="text-xs text-white/60">Analytics & API Development</div>
              </div>
              <div className="space-y-2">
                <div className="text-yellow-400 font-semibold">Q1 2026</div>
                <div className="text-xs text-white/60">Team Collaboration & Security</div>
              </div>
              <div className="space-y-2">
                <div className="text-purple-400 font-semibold">Q2 2026</div>
                <div className="text-xs text-white/60">Automation & Enterprise Features</div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

export default AdvancedFeatures;
