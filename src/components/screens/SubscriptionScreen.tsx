import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, Zap, Crown, Rocket, Gift } from 'lucide-react';
import { GlassCard } from '../GlassCard';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useTheme } from '../../contexts/ThemeContext';

interface SubscriptionScreenProps {
  onBack: () => void;
  onSubscribe: (plan: string) => void;
}

const plans = [
  {
    id: 'free',
    name: 'Free',
    icon: Zap,
    credits: 50,
    period: 'per day',
    price: 0,
    color: 'from-gray-400 to-gray-500',
    features: [
      '50 credits daily',
      'Basic AI summaries',
      'Text & PDF input',
      'Standard processing'
    ],
    popular: false
  },
  {
    id: 'starter',
    name: 'Starter',
    icon: Zap,
    credits: 500,
    period: 'one-time',
    price: 1.99,
    monthlyPrice: 19.99,
    annualPrice: 199.99,
    color: 'from-blue-400 to-cyan-400',
    features: [
      '500 credits',
      'Advanced AI summaries',
      'All input methods',
      'Priority processing',
      'Translation feature',
      'Quiz generation'
    ],
    popular: false
  },
  {
    id: 'pro',
    name: 'Pro',
    icon: Crown,
    credits: 1300,
    period: 'one-time',
    price: 3.99,
    monthlyPrice: 39.99,
    annualPrice: 399.99,
    color: 'from-purple-400 to-pink-400',
    features: [
      '1300 credits',
      'Premium AI features',
      'All input methods',
      'Fast processing',
      'Translation & Quiz',
      'Flashcards generation',
      'Export to multiple formats'
    ],
    popular: true
  },
  {
    id: 'premium',
    name: 'Premium',
    icon: Rocket,
    credits: 2500,
    period: 'one-time',
    price: 7.99,
    monthlyPrice: 79.99,
    annualPrice: 799.99,
    color: 'from-orange-400 to-red-400',
    features: [
      '2500 credits',
      'Unlimited AI features',
      'All input methods',
      'Lightning fast',
      'All premium features',
      'Priority support',
      '30-day refund guarantee'
    ],
    popular: false
  }
];

export function SubscriptionScreen({ onBack, onSubscribe }: SubscriptionScreenProps) {
  const { theme } = useTheme();
  const [billingPeriod, setBillingPeriod] = useState<'onetime' | 'monthly' | 'annual'>('onetime');

  const getPrice = (plan: typeof plans[0]) => {
    if (plan.price === 0) return 'Free';
    if (billingPeriod === 'monthly') return `$${plan.monthlyPrice}/mo`;
    if (billingPeriod === 'annual') return `$${plan.annualPrice}/yr`;
    return `$${plan.price}`;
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
              Subscription Plans
            </h1>
            <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
              Choose the perfect plan for you
            </p>
          </div>
        </div>

        {/* Billing Period Toggle */}
        <GlassCard className="p-2 inline-flex gap-1 mb-6">
          <button
            onClick={() => setBillingPeriod('onetime')}
            className={`px-4 py-2 rounded-lg transition-all ${
              billingPeriod === 'onetime'
                ? theme === 'dark'
                  ? 'bg-white/20 text-white'
                  : 'bg-gray-900/20 text-gray-900'
                : theme === 'dark'
                  ? 'text-white/60'
                  : 'text-gray-600'
            }`}
          >
            One-time
          </button>
          <button
            onClick={() => setBillingPeriod('monthly')}
            className={`px-4 py-2 rounded-lg transition-all ${
              billingPeriod === 'monthly'
                ? theme === 'dark'
                  ? 'bg-white/20 text-white'
                  : 'bg-gray-900/20 text-gray-900'
                : theme === 'dark'
                  ? 'text-white/60'
                  : 'text-gray-600'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingPeriod('annual')}
            className={`px-4 py-2 rounded-lg transition-all relative ${
              billingPeriod === 'annual'
                ? theme === 'dark'
                  ? 'bg-white/20 text-white'
                  : 'bg-gray-900/20 text-gray-900'
                : theme === 'dark'
                  ? 'text-white/60'
                  : 'text-gray-600'
            }`}
          >
            Annual
            <Badge className="absolute -top-2 -right-2 bg-green-500 text-white border-0">
              Save 20%
            </Badge>
          </button>
        </GlassCard>
      </div>

      {/* Plans */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 space-y-4">
        {plans.map((plan, index) => {
          const Icon = plan.icon;
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className={`p-4 sm:p-6 relative overflow-hidden ${
                plan.popular ? 'ring-2 ring-purple-400' : ''
              }`}>
                {plan.popular && (
                  <Badge className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                    Most Popular
                  </Badge>
                )}

                <div className="flex items-start gap-4 mb-4">
                  <div className={`flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                      {plan.name}
                    </h3>
                    <p className={theme === 'dark' ? 'text-white/60' : 'text-gray-600'}>
                      {plan.credits} credits {plan.period}
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {getPrice(plan)}
                    </span>
                    {plan.price !== 0 && billingPeriod !== 'onetime' && (
                      <span className={theme === 'dark' ? 'text-white/60' : 'text-gray-600'}>
                        billed {billingPeriod}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className={`w-5 h-5 flex-shrink-0 ${
                        theme === 'dark' ? 'text-green-400' : 'text-green-600'
                      }`} />
                      <span className={theme === 'dark' ? 'text-white/80' : 'text-gray-700'}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={() => onSubscribe(plan.id)}
                  className={`w-full ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                      : theme === 'dark'
                        ? 'bg-white/10 text-white hover:bg-white/20'
                        : 'bg-gray-900/10 text-gray-900 hover:bg-gray-900/20'
                  }`}
                >
                  {plan.price === 0 ? 'Current Plan' : 'Subscribe Now'}
                </Button>
              </GlassCard>
            </motion.div>
          );
        })}

        {/* Referral Bonus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <GlassCard className="p-4 sm:p-6 bg-gradient-to-br from-green-500/20 to-teal-500/20">
            <div className="flex items-start gap-3">
              <Gift className={`w-6 h-6 flex-shrink-0 ${
                theme === 'dark' ? 'text-green-300' : 'text-green-600'
              }`} />
              <div>
                <h3 className={`mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  Earn Free Credits
                </h3>
                <p className={`mb-3 ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                  Refer friends and get 100 bonus credits for each successful referral!
                </p>
                <Button
                  variant="outline"
                  className={`${
                    theme === 'dark'
                      ? 'border-green-400/50 text-green-300 hover:bg-green-500/10'
                      : 'border-green-600/50 text-green-700 hover:bg-green-500/10'
                  }`}
                >
                  View Referral Program
                </Button>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <div className="h-4" />
      </div>
    </div>
  );
}
