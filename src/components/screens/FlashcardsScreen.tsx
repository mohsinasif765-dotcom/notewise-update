import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight, RotateCw, Check } from 'lucide-react';
import { GlassCard } from '../GlassCard';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { useTheme } from '../../contexts/ThemeContext';

interface FlashcardsScreenProps {
  noteId: string;
  onBack: () => void;
}

const mockFlashcards = [
  {
    front: 'Q4 Revenue Target Increase',
    back: 'The Q4 revenue target was increased by 15% based on current trajectory and new product promise.'
  },
  {
    front: 'New Product Launch Date',
    back: 'November 15th - Development team is on track with marketing materials already in preparation.'
  },
  {
    front: 'Marketing Campaign Timeline',
    back: 'Campaign starts in 2 weeks with creative assets ready and ad budget approved.'
  },
  {
    front: 'New Team Members',
    back: '3 new team members need to be hired by the end of the month. HR will expedite the hiring process.'
  },
  {
    front: 'Weekly Sync Meeting Change',
    back: 'Weekly sync meetings have been moved to Thursdays to better accommodate everyone\'s schedule.'
  }
];

export function FlashcardsScreen({ noteId, onBack }: FlashcardsScreenProps) {
  const { theme } = useTheme();
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredCards, setMasteredCards] = useState<boolean[]>(
    new Array(mockFlashcards.length).fill(false)
  );

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentCard < mockFlashcards.length - 1) {
      setCurrentCard(currentCard + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentCard > 0) {
      setCurrentCard(currentCard - 1);
      setIsFlipped(false);
    }
  };

  const handleMastered = () => {
    const newMastered = [...masteredCards];
    newMastered[currentCard] = true;
    setMasteredCards(newMastered);
    if (currentCard < mockFlashcards.length - 1) {
      handleNext();
    }
  };

  const progress = ((currentCard + 1) / mockFlashcards.length) * 100;
  const masteredCount = masteredCards.filter(Boolean).length;
  const card = mockFlashcards[currentCard];

  return (
    <div className="flex-1 flex flex-col pb-24">
      {/* Header */}
      <div className="p-4 sm:p-6">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className={`p-2 rounded-lg transition-colors ${
              theme === 'dark'
                ? 'text-white hover:bg-white/10'
                : 'text-gray-900 hover:bg-gray-900/10'
            }`}
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
              Flashcards
            </h1>
            <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
              Card {currentCard + 1} of {mockFlashcards.length}
            </p>
          </div>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
            theme === 'dark' ? 'bg-white/10' : 'bg-gray-900/10'
          }`}>
            <Check className="w-4 h-4 text-green-400" />
            <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
              {masteredCount} / {mockFlashcards.length}
            </span>
          </div>
        </div>

        {/* Progress */}
        <Progress value={progress} className="h-2" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCard}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-2xl"
          >
            {/* Flashcard */}
            <div
              className="relative cursor-pointer mb-6"
              style={{ perspective: '1000px', height: '400px' }}
              onClick={handleFlip}
            >
              <motion.div
                className="absolute inset-0"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front */}
                <GlassCard
                  className="absolute inset-0 flex items-center justify-center p-8 text-center"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div>
                    <div className={`mb-4 text-sm ${
                      theme === 'dark' ? 'text-white/60' : 'text-gray-600'
                    }`}>
                      FRONT
                    </div>
                    <h2 className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                      {card.front}
                    </h2>
                    {masteredCards[currentCard] && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center"
                      >
                        <Check className="w-6 h-6 text-white" />
                      </motion.div>
                    )}
                  </div>
                </GlassCard>

                {/* Back */}
                <GlassCard
                  className="absolute inset-0 flex items-center justify-center p-8 text-center bg-gradient-to-br from-cyan-500/20 to-blue-500/20"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                >
                  <div>
                    <div className={`mb-4 text-sm ${
                      theme === 'dark' ? 'text-white/60' : 'text-gray-600'
                    }`}>
                      BACK
                    </div>
                    <p className={`leading-relaxed ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {card.back}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            </div>

            {/* Hint */}
            <div className="text-center mb-6">
              <Button
                onClick={handleFlip}
                variant="ghost"
                className={`${
                  theme === 'dark'
                    ? 'text-white/60 hover:text-white hover:bg-white/10'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-900/10'
                }`}
              >
                <RotateCw className="mr-2 w-4 h-4" />
                Tap to flip card
              </Button>
            </div>

            {/* Controls */}
            <div className="space-y-3">
              {/* Navigation */}
              <div className="flex gap-3">
                <Button
                  onClick={handlePrevious}
                  disabled={currentCard === 0}
                  variant="outline"
                  className={`flex-1 ${
                    theme === 'dark'
                      ? 'border-white/20 text-white hover:bg-white/10'
                      : 'border-gray-200/50 text-gray-900 hover:bg-gray-900/10'
                  }`}
                >
                  <ChevronLeft className="mr-2 w-5 h-5" />
                  Previous
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={currentCard === mockFlashcards.length - 1}
                  variant="outline"
                  className={`flex-1 ${
                    theme === 'dark'
                      ? 'border-white/20 text-white hover:bg-white/10'
                      : 'border-gray-200/50 text-gray-900 hover:bg-gray-900/10'
                  }`}
                >
                  Next
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </div>

              {/* Mark as Mastered */}
              {!masteredCards[currentCard] && (
                <Button
                  onClick={handleMastered}
                  className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white hover:from-green-600 hover:to-teal-600"
                >
                  <Check className="mr-2 w-5 h-5" />
                  Mark as Mastered
                </Button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
