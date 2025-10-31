import { motion } from 'motion/react';
import { ArrowLeft, Plus, TrendingDown, TrendingUp, Sparkles, FileText, FileUp, Mic, Camera, Languages, GraduationCap, Brain } from 'lucide-react';
import { GlassCard } from '../GlassCard';
import { Button } from '../ui/button';
import { useTheme } from '../../contexts/ThemeContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface CreditsScreenProps {
  onBack: () => void;
  onBuyCredits: () => void;
}

const creditHistory = [
  { date: 'Oct 25', credits: 450, type: 'balance' },
  { date: 'Oct 26', credits: 420, type: 'balance' },
  { date: 'Oct 27', credits: 530, type: 'balance' },
  { date: 'Oct 28', credits: 480, type: 'balance' },
  { date: 'Oct 29', credits: 650, type: 'balance' },
  { date: 'Oct 30', credits: 580, type: 'balance' },
  { date: 'Oct 31', credits: 720, type: 'balance' }
];

const recentTransactions = [
  {
    id: '1',
    type: 'debit',
    service: 'Audio Transcription',
    icon: Mic,
    credits: -30,
    time: '2 hours ago',
    color: 'from-green-400 to-teal-400'
  },
  {
    id: '2',
    type: 'credit',
    service: 'Daily Free Credits',
    icon: Sparkles,
    credits: +50,
    time: '3 hours ago',
    color: 'from-purple-400 to-pink-400'
  },
  {
    id: '3',
    type: 'debit',
    service: 'PDF Summary',
    icon: FileUp,
    credits: -25,
    time: '5 hours ago',
    color: 'from-blue-400 to-cyan-400'
  },
  {
    id: '4',
    type: 'debit',
    service: 'Translation',
    icon: Languages,
    credits: -15,
    time: 'Yesterday',
    color: 'from-indigo-400 to-purple-400'
  },
  {
    id: '5',
    type: 'credit',
    service: 'Purchased Credits',
    icon: Plus,
    credits: +500,
    time: 'Yesterday',
    color: 'from-yellow-400 to-orange-400'
  },
  {
    id: '6',
    type: 'debit',
    service: 'Quiz Generation',
    icon: GraduationCap,
    credits: -20,
    time: '2 days ago',
    color: 'from-pink-400 to-rose-400'
  },
  {
    id: '7',
    type: 'debit',
    service: 'Flashcards',
    icon: Brain,
    credits: -20,
    time: '2 days ago',
    color: 'from-cyan-400 to-blue-400'
  },
  {
    id: '8',
    type: 'debit',
    service: 'Image OCR',
    icon: Camera,
    credits: -20,
    time: '3 days ago',
    color: 'from-orange-400 to-yellow-400'
  }
];

const creditCosts = [
  { service: 'Text Summary', cost: 10 },
  { service: 'PDF Analysis', cost: 25 },
  { service: 'Audio Transcription', cost: 30 },
  { service: 'Image OCR', cost: 20 },
  { service: 'Translation', cost: 15 },
  { service: 'Quiz Generation', cost: 20 },
  { service: 'Flashcards', cost: 20 }
];

export function CreditsScreen({ onBack, onBuyCredits }: CreditsScreenProps) {
  const { theme } = useTheme();
  const currentCredits = 720;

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
              Credits
            </h1>
            <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
              Manage your credits
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 space-y-4 sm:space-y-6">
        {/* Current Balance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard className="p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20">
            <div className="text-center mb-4">
              <p className={`mb-2 ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                Available Credits
              </p>
              <h2 className={`mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {currentCredits.toLocaleString()}
              </h2>
              <div className="flex items-center justify-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-green-400">
                  +140 this week
                </span>
              </div>
            </div>
            <Button
              onClick={onBuyCredits}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
            >
              <Plus className="mr-2 w-5 h-5" />
              Buy More Credits
            </Button>
          </GlassCard>
        </motion.div>

        {/* Credits Usage Graph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Credits History
          </h3>
          <GlassCard className="p-4">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={creditHistory}>
                <defs>
                  <linearGradient id="creditGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#ffffff20' : '#00000020'} />
                <XAxis 
                  dataKey="date" 
                  stroke={theme === 'dark' ? '#ffffff60' : '#00000060'}
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke={theme === 'dark' ? '#ffffff60' : '#00000060'}
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    color: theme === 'dark' ? '#ffffff' : '#000000'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="credits" 
                  stroke="#a855f7" 
                  strokeWidth={2}
                  fill="url(#creditGradient)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>

        {/* Credit Costs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Service Costs
          </h3>
          <GlassCard className="p-4">
            <div className="space-y-3">
              {creditCosts.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className={theme === 'dark' ? 'text-white/80' : 'text-gray-700'}>
                    {item.service}
                  </span>
                  <span className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {item.cost} credits
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Recent Transactions
          </h3>
          <div className="space-y-3">
            {recentTransactions.map((transaction, index) => {
              const Icon = transaction.icon;
              return (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                >
                  <GlassCard className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br ${transaction.color} flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className={`truncate ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                          {transaction.service}
                        </h4>
                        <p className={theme === 'dark' ? 'text-white/60' : 'text-gray-600'}>
                          {transaction.time}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {transaction.type === 'debit' ? (
                          <TrendingDown className="w-4 h-4 text-red-400" />
                        ) : (
                          <TrendingUp className="w-4 h-4 text-green-400" />
                        )}
                        <span className={`${
                          transaction.type === 'debit' ? 'text-red-400' : 'text-green-400'
                        }`}>
                          {transaction.credits > 0 ? '+' : ''}{transaction.credits}
                        </span>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <div className="h-4" />
      </div>
    </div>
  );
}
