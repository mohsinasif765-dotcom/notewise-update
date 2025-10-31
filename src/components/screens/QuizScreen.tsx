import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Check, X, ChevronRight, Trophy, RotateCcw } from 'lucide-react';
import { GlassCard } from '../GlassCard';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { useTheme } from '../../contexts/ThemeContext';

interface QuizScreenProps {
  noteId: string;
  onBack: () => void;
}

const mockQuizData = [
  {
    question: 'What was the main topic discussed in the Q4 planning meeting?',
    options: [
      'Revenue targets and product launch',
      'Team restructuring',
      'Office relocation',
      'Budget cuts'
    ],
    correctAnswer: 0
  },
  {
    question: 'By what percentage was the Q4 revenue target increased?',
    options: ['10%', '15%', '20%', '25%'],
    correctAnswer: 1
  },
  {
    question: 'When is the new product launch scheduled?',
    options: ['October 15th', 'November 1st', 'November 15th', 'December 1st'],
    correctAnswer: 2
  },
  {
    question: 'How many new team members need to be hired?',
    options: ['2', '3', '4', '5'],
    correctAnswer: 1
  },
  {
    question: 'Which day were weekly sync meetings moved to?',
    options: ['Monday', 'Wednesday', 'Thursday', 'Friday'],
    correctAnswer: 2
  }
];

export function QuizScreen({ noteId, onBack }: QuizScreenProps) {
  const { theme } = useTheme();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(
    new Array(mockQuizData.length).fill(false)
  );
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswerSelect = (index: number) => {
    if (answeredQuestions[currentQuestion]) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    
    const isCorrect = selectedAnswer === mockQuizData[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore(score + 1);
    }
    
    const newAnswered = [...answeredQuestions];
    newAnswered[currentQuestion] = true;
    setAnsweredQuestions(newAnswered);
    setShowResult(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < mockQuizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredQuestions(new Array(mockQuizData.length).fill(false));
    setQuizCompleted(false);
  };

  const progress = ((currentQuestion + 1) / mockQuizData.length) * 100;
  const question = mockQuizData[currentQuestion];

  if (quizCompleted) {
    const percentage = Math.round((score / mockQuizData.length) * 100);
    return (
      <div className="flex-1 flex flex-col pb-24">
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
            <h1 className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
              Quiz Completed!
            </h1>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md"
          >
            <GlassCard className="p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 mb-6"
              >
                <Trophy className="w-12 h-12 text-white" />
              </motion.div>

              <h2 className={`mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Great Job!
              </h2>
              <p className={`mb-6 ${theme === 'dark' ? 'text-white/70' : 'text-gray-600'}`}>
                You scored
              </p>

              <div className="mb-8">
                <div className={`mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {score} / {mockQuizData.length}
                </div>
                <div className={`${theme === 'dark' ? 'text-white/60' : 'text-gray-600'}`}>
                  {percentage}% correct
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={handleRestart}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
                >
                  <RotateCcw className="mr-2 w-5 h-5" />
                  Retake Quiz
                </Button>
                <Button
                  onClick={onBack}
                  variant="outline"
                  className={`w-full ${
                    theme === 'dark'
                      ? 'border-white/20 text-white hover:bg-white/10'
                      : 'border-gray-200/50 text-gray-900 hover:bg-gray-900/10'
                  }`}
                >
                  Back to Note
                </Button>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    );
  }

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
              Quiz
            </h1>
            <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
              Question {currentQuestion + 1} of {mockQuizData.length}
            </p>
          </div>
          <div className={`px-4 py-2 rounded-full ${
            theme === 'dark' ? 'bg-white/10' : 'bg-gray-900/10'
          }`}>
            <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
              {score} / {mockQuizData.length}
            </span>
          </div>
        </div>

        {/* Progress */}
        <Progress value={progress} className="h-2" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Question */}
            <GlassCard className="p-6">
              <h2 className={`mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {question.question}
              </h2>

              {/* Options */}
              <div className="space-y-3">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === question.correctAnswer;
                  const showCorrectAnswer = showResult && answeredQuestions[currentQuestion];
                  
                  let cardClass = '';
                  if (showCorrectAnswer) {
                    if (isCorrect) {
                      cardClass = 'ring-2 ring-green-400 bg-green-500/20';
                    } else if (isSelected && !isCorrect) {
                      cardClass = 'ring-2 ring-red-400 bg-red-500/20';
                    }
                  } else if (isSelected) {
                    cardClass = theme === 'dark' ? 'ring-2 ring-purple-400' : 'ring-2 ring-purple-500';
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={answeredQuestions[currentQuestion]}
                      className={`w-full text-left p-4 rounded-xl transition-all ${cardClass} ${
                        theme === 'dark'
                          ? 'bg-white/10 hover:bg-white/15'
                          : 'bg-white/60 hover:bg-white/80'
                      } ${answeredQuestions[currentQuestion] ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                          showCorrectAnswer && isCorrect
                            ? 'bg-green-500'
                            : showCorrectAnswer && isSelected && !isCorrect
                              ? 'bg-red-500'
                              : isSelected
                                ? 'bg-purple-500'
                                : theme === 'dark'
                                  ? 'bg-white/20'
                                  : 'bg-gray-900/20'
                        }`}>
                          {showCorrectAnswer && isCorrect ? (
                            <Check className="w-5 h-5 text-white" />
                          ) : showCorrectAnswer && isSelected && !isCorrect ? (
                            <X className="w-5 h-5 text-white" />
                          ) : (
                            <span className={`${
                              isSelected
                                ? 'text-white'
                                : theme === 'dark'
                                  ? 'text-white/60'
                                  : 'text-gray-600'
                            }`}>
                              {String.fromCharCode(65 + index)}
                            </span>
                          )}
                        </div>
                        <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                          {option}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </GlassCard>

            {/* Submit/Next Button */}
            <Button
              onClick={showResult ? handleNextQuestion : handleSubmitAnswer}
              disabled={selectedAnswer === null}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 disabled:opacity-50"
            >
              {showResult ? (
                currentQuestion < mockQuizData.length - 1 ? (
                  <>
                    Next Question
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </>
                ) : (
                  'View Results'
                )
              ) : (
                'Submit Answer'
              )}
            </Button>
          </motion.div>
        </AnimatePresence>

        <div className="h-4" />
      </div>
    </div>
  );
}
