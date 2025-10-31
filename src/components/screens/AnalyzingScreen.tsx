import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Brain, FileText, Zap, Check } from 'lucide-react';
import { AnimatedBackground } from '../AnimatedBackground';
import { GlassCard } from '../GlassCard';
import { Progress } from '../ui/progress';
import { useTheme } from '../../contexts/ThemeContext';

interface AnalyzingScreenProps {
  type: 'text' | 'pdf' | 'audio' | 'image';
  onComplete: () => void;
}

const processingSteps = {
  text: [
    'Reading your content...',
    'Analyzing text structure...',
    'Identifying key concepts...',
    'Extracting important information...',
    'Generating AI summary...',
    'Creating action items...',
    'Finalizing your note...'
  ],
  pdf: [
    'Uploading document...',
    'Scanning pages...',
    'Extracting text content...',
    'Understanding document structure...',
    'Analyzing key information...',
    'Generating comprehensive summary...',
    'Creating your note...'
  ],
  audio: [
    'Processing audio file...',
    'Transcribing speech to text...',
    'Identifying speakers...',
    'Analyzing conversation flow...',
    'Extracting key points...',
    'Generating summary...',
    'Creating action items...'
  ],
  image: [
    'Processing image...',
    'Recognizing text content...',
    'Analyzing visual elements...',
    'Extracting written information...',
    'Understanding context...',
    'Generating structured notes...',
    'Finalizing results...'
  ]
};

export function AnalyzingScreen({ type, onComplete }: AnalyzingScreenProps) {
  const { theme } = useTheme();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const steps = processingSteps[type];

  useEffect(() => {
    const totalDuration = 8000; // 8 seconds total
    const stepDuration = totalDuration / steps.length;
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return prev;
        }
        return prev + 1;
      });
    }, stepDuration);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, totalDuration / 100);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [steps.length, onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <AnimatedBackground />
      
      <div className="w-full max-w-md mx-4 sm:mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          {/* Animated Icon */}
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{
              rotate: { duration: 3, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
            className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 mb-6 sm:mb-8"
          >
            <Brain className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
          </motion.div>

          <h2 className={`mb-2 sm:mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            AI Processing
          </h2>
          
          <GlassCard className="p-6 sm:p-8 mb-6">
            {/* Progress Bar */}
            <div className="mb-6">
              <Progress value={progress} className="h-2" />
              <p className={`mt-2 ${theme === 'dark' ? 'text-white/60' : 'text-gray-600'}`}>
                {progress}%
              </p>
            </div>

            {/* Processing Steps */}
            <div className="space-y-3 text-left">
              <AnimatePresence mode="wait">
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ 
                      opacity: index <= currentStep ? 1 : 0.3,
                      x: 0 
                    }}
                    className="flex items-center gap-3"
                  >
                    {index < currentStep ? (
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                    ) : index === currentStep ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles className="w-5 h-5 text-purple-400 flex-shrink-0" />
                      </motion.div>
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-400/50 flex-shrink-0" />
                    )}
                    <span className={`${
                      index === currentStep
                        ? theme === 'dark' ? 'text-white' : 'text-gray-900'
                        : theme === 'dark' ? 'text-white/50' : 'text-gray-500'
                    }`}>
                      {step}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </GlassCard>

          {/* Capability Showcase */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                className={`px-3 py-1 rounded-full ${
                  theme === 'dark' ? 'bg-white/10' : 'bg-gray-900/10'
                }`}
              >
                <span className={`flex items-center gap-1 ${
                  theme === 'dark' ? 'text-white/80' : 'text-gray-700'
                }`}>
                  <Zap className="w-3 h-3" />
                  Smart Summarization
                </span>
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className={`px-3 py-1 rounded-full ${
                  theme === 'dark' ? 'bg-white/10' : 'bg-gray-900/10'
                }`}
              >
                <span className={`flex items-center gap-1 ${
                  theme === 'dark' ? 'text-white/80' : 'text-gray-700'
                }`}>
                  <FileText className="w-3 h-3" />
                  Key Insights
                </span>
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className={`px-3 py-1 rounded-full ${
                  theme === 'dark' ? 'bg-white/10' : 'bg-gray-900/10'
                }`}
              >
                <span className={`flex items-center gap-1 ${
                  theme === 'dark' ? 'text-white/80' : 'text-gray-700'
                }`}>
                  <Brain className="w-3 h-3" />
                  AI-Powered
                </span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
