import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Languages, ArrowRightLeft, Copy, Check, Volume2 } from 'lucide-react';
import { GlassCard } from '../GlassCard';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useTheme } from '../../contexts/ThemeContext';

interface TranslationScreenProps {
  noteId: string;
  originalText: string;
  onBack: () => void;
}

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'ur', name: 'Urdu', flag: '🇵🇰' }
];

export function TranslationScreen({ noteId, originalText, onBack }: TranslationScreenProps) {
  const { theme } = useTheme();
  const [fromLang, setFromLang] = useState('en');
  const [toLang, setToLang] = useState('es');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleTranslate = () => {
    setIsTranslating(true);
    // Simulate translation
    setTimeout(() => {
      setTranslatedText('Esta es una traducción simulada del texto original. En una aplicación real, esto usaría una API de traducción real para proporcionar traducciones precisas.');
      setIsTranslating(false);
    }, 2000);
  };

  const handleSwapLanguages = () => {
    setFromLang(toLang);
    setToLang(fromLang);
    if (translatedText) {
      setTranslatedText('');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
          <div>
            <h1 className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
              Translation
            </h1>
            <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
              Translate your notes to any language
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 space-y-4">
        {/* Language Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <label className={`block mb-2 ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                  From
                </label>
                <Select value={fromLang} onValueChange={setFromLang}>
                  <SelectTrigger className={theme === 'dark' ? 'bg-white/10 border-white/20 text-white' : 'bg-white/60 border-gray-200/50 text-gray-900'}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map(lang => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <button
                onClick={handleSwapLanguages}
                className={`mt-8 p-2 rounded-lg transition-colors ${
                  theme === 'dark'
                    ? 'hover:bg-white/10 text-white'
                    : 'hover:bg-gray-900/10 text-gray-900'
                }`}
              >
                <ArrowRightLeft className="w-5 h-5" />
              </button>

              <div className="flex-1">
                <label className={`block mb-2 ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                  To
                </label>
                <Select value={toLang} onValueChange={setToLang}>
                  <SelectTrigger className={theme === 'dark' ? 'bg-white/10 border-white/20 text-white' : 'bg-white/60 border-gray-200/50 text-gray-900'}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map(lang => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Original Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className={`mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Original Text
          </h3>
          <GlassCard className="p-4">
            <Textarea
              value={originalText}
              readOnly
              className={`min-h-[150px] bg-transparent border-0 resize-none ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}
            />
            <div className="flex gap-2 mt-3">
              <Button
                variant="outline"
                size="sm"
                className={theme === 'dark' ? 'border-white/20 text-white hover:bg-white/10' : 'border-gray-200/50 text-gray-900 hover:bg-gray-900/10'}
              >
                <Volume2 className="w-4 h-4 mr-1" />
                Listen
              </Button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Translate Button */}
        {!translatedText && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Button
              onClick={handleTranslate}
              disabled={isTranslating}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600"
            >
              <Languages className="mr-2 w-5 h-5" />
              {isTranslating ? 'Translating...' : 'Translate (15 credits)'}
            </Button>
          </motion.div>
        )}

        {/* Translated Text */}
        {translatedText && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3 className={`mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Translated Text
            </h3>
            <GlassCard className="p-4 bg-gradient-to-br from-indigo-500/20 to-purple-500/20">
              <Textarea
                value={translatedText}
                readOnly
                className={`min-h-[150px] bg-transparent border-0 resize-none ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}
              />
              <div className="flex gap-2 mt-3">
                <Button
                  onClick={handleCopy}
                  variant="outline"
                  size="sm"
                  className={theme === 'dark' ? 'border-white/20 text-white hover:bg-white/10' : 'border-gray-200/50 text-gray-900 hover:bg-gray-900/10'}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-1" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className={theme === 'dark' ? 'border-white/20 text-white hover:bg-white/10' : 'border-gray-200/50 text-gray-900 hover:bg-gray-900/10'}
                >
                  <Volume2 className="w-4 h-4 mr-1" />
                  Listen
                </Button>
              </div>
            </GlassCard>
          </motion.div>
        )}

        <div className="h-4" />
      </div>
    </div>
  );
}
