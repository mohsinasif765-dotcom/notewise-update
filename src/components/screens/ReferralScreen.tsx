import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Gift, Copy, Check, Users, TrendingUp, Share2 } from 'lucide-react';
import { GlassCard } from '../GlassCard';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useTheme } from '../../contexts/ThemeContext';

interface ReferralScreenProps {
  onBack: () => void;
}

export function ReferralScreen({ onBack }: ReferralScreenProps) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const referralCode = 'NOTEWISE2024';
  const referralLink = 'https://notewiseai.com/ref/NOTEWISE2024';

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join NoteWise AI',
          text: `Use my referral code ${referralCode} to get 100 free credits!`,
          url: referralLink
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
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
              Referral Program
            </h1>
            <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
              Earn credits by inviting friends
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 space-y-6">
        {/* Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard className="p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-center">
            <Gift className={`w-16 h-16 mx-auto mb-4 ${
              theme === 'dark' ? 'text-purple-300' : 'text-purple-600'
            }`} />
            <h2 className={`mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Give 100, Get 100
            </h2>
            <p className={`${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
              Your friend gets 100 bonus credits, and you get 100 credits when they sign up!
            </p>
          </GlassCard>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3"
        >
          <GlassCard className="p-4 text-center">
            <Users className={`w-6 h-6 mx-auto mb-2 ${
              theme === 'dark' ? 'text-blue-300' : 'text-blue-600'
            }`} />
            <div className={`mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              5
            </div>
            <div className={theme === 'dark' ? 'text-white/60' : 'text-gray-600'}>
              Referrals
            </div>
          </GlassCard>

          <GlassCard className="p-4 text-center">
            <TrendingUp className={`w-6 h-6 mx-auto mb-2 ${
              theme === 'dark' ? 'text-green-300' : 'text-green-600'
            }`} />
            <div className={`mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              500
            </div>
            <div className={theme === 'dark' ? 'text-white/60' : 'text-gray-600'}>
              Earned
            </div>
          </GlassCard>

          <GlassCard className="p-4 text-center">
            <Gift className={`w-6 h-6 mx-auto mb-2 ${
              theme === 'dark' ? 'text-purple-300' : 'text-purple-600'
            }`} />
            <div className={`mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              100
            </div>
            <div className={theme === 'dark' ? 'text-white/60' : 'text-gray-600'}>
              Pending
            </div>
          </GlassCard>
        </motion.div>

        {/* Referral Code */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Your Referral Code
          </h3>
          <GlassCard className="p-4">
            <div className="flex gap-2">
              <Input
                value={referralCode}
                readOnly
                className={`flex-1 text-center ${
                  theme === 'dark'
                    ? 'bg-white/10 border-white/20 text-white'
                    : 'bg-white/60 border-gray-200/50 text-gray-900'
                }`}
              />
              <Button
                onClick={() => handleCopy(referralCode)}
                className={theme === 'dark' 
                  ? 'bg-white/10 hover:bg-white/20 text-white'
                  : 'bg-gray-900/10 hover:bg-gray-900/20 text-gray-900'
                }
              >
                {copied ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </Button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Referral Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Share Your Link
          </h3>
          <GlassCard className="p-4">
            <div className="flex gap-2 mb-3">
              <Input
                value={referralLink}
                readOnly
                className={`flex-1 ${
                  theme === 'dark'
                    ? 'bg-white/10 border-white/20 text-white'
                    : 'bg-white/60 border-gray-200/50 text-gray-900'
                }`}
              />
              <Button
                onClick={() => handleCopy(referralLink)}
                className={theme === 'dark' 
                  ? 'bg-white/10 hover:bg-white/20 text-white'
                  : 'bg-gray-900/10 hover:bg-gray-900/20 text-gray-900'
                }
              >
                {copied ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </Button>
            </div>
            <Button
              onClick={handleShare}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
            >
              <Share2 className="mr-2 w-5 h-5" />
              Share via...
            </Button>
          </GlassCard>
        </motion.div>

        {/* How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            How It Works
          </h3>
          <GlassCard className="p-6">
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white">
                  1
                </div>
                <div>
                  <h4 className={`mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    Share Your Code
                  </h4>
                  <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
                    Send your referral code or link to friends
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white">
                  2
                </div>
                <div>
                  <h4 className={`mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    They Sign Up
                  </h4>
                  <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
                    Your friend creates an account using your code
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-teal-400 flex items-center justify-center text-white">
                  3
                </div>
                <div>
                  <h4 className={`mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    Earn Credits
                  </h4>
                  <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
                    Both of you receive 100 bonus credits!
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Recent Referrals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Recent Referrals
          </h3>
          <div className="space-y-3">
            {[
              { name: 'Sarah M.', date: '2 days ago', status: 'Earned', credits: 100 },
              { name: 'John D.', date: '5 days ago', status: 'Earned', credits: 100 },
              { name: 'Emma W.', date: '1 week ago', status: 'Earned', credits: 100 },
              { name: 'Mike R.', date: '2 weeks ago', status: 'Pending', credits: 100 },
              { name: 'Lisa K.', date: '3 weeks ago', status: 'Earned', credits: 100 }
            ].map((referral, index) => (
              <GlassCard key={index} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${
                      theme === 'dark' ? 'bg-white/10' : 'bg-gray-900/10'
                    } flex items-center justify-center`}>
                      <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                        {referral.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                        {referral.name}
                      </div>
                      <div className={theme === 'dark' ? 'text-white/60' : 'text-gray-600'}>
                        {referral.date}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={referral.status === 'Earned' ? 'text-green-400' : 'text-yellow-400'}>
                      {referral.status}
                    </div>
                    <div className={theme === 'dark' ? 'text-white/60' : 'text-gray-600'}>
                      +{referral.credits}
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>

        <div className="h-4" />
      </div>
    </div>
  );
}
