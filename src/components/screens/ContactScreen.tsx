import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Mail, MessageSquare, Send, Check } from 'lucide-react';
import { GlassCard } from '../GlassCard';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useTheme } from '../../contexts/ThemeContext';

interface ContactScreenProps {
  onBack: () => void;
}

export function ContactScreen({ onBack }: ContactScreenProps) {
  const { theme } = useTheme();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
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
              Contact Us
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
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-teal-400 mb-6"
              >
                <Check className="w-10 h-10 text-white" />
              </motion.div>

              <h2 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Message Sent!
              </h2>
              <p className={`mb-6 ${theme === 'dark' ? 'text-white/70' : 'text-gray-600'}`}>
                Thank you for contacting us. We'll get back to you within 24-48 hours.
              </p>

              <Button
                onClick={onBack}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
              >
                Back to App
              </Button>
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
          <div>
            <h1 className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
              Contact Us
            </h1>
            <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
              We'd love to hear from you
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 space-y-6">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid sm:grid-cols-2 gap-3"
        >
          <GlassCard className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className={`mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  Email
                </h3>
                <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
                  support@notewiseai.com
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className={`mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  Live Chat
                </h3>
                <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
                  Available 9 AM - 5 PM EST
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                  Name
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`${
                    theme === 'dark'
                      ? 'bg-white/10 border-white/20 text-white placeholder:text-white/50'
                      : 'bg-white/60 border-gray-200/50 text-gray-900 placeholder:text-gray-500'
                  }`}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`${
                    theme === 'dark'
                      ? 'bg-white/10 border-white/20 text-white placeholder:text-white/50'
                      : 'bg-white/60 border-gray-200/50 text-gray-900 placeholder:text-gray-500'
                  }`}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                  Subject
                </Label>
                <Select
                  value={formData.subject}
                  onValueChange={(value) => setFormData({ ...formData, subject: value })}
                  required
                >
                  <SelectTrigger className={`${
                    theme === 'dark'
                      ? 'bg-white/10 border-white/20 text-white'
                      : 'bg-white/60 border-gray-200/50 text-gray-900'
                  }`}>
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Inquiry</SelectItem>
                    <SelectItem value="support">Technical Support</SelectItem>
                    <SelectItem value="billing">Billing Question</SelectItem>
                    <SelectItem value="feature">Feature Request</SelectItem>
                    <SelectItem value="bug">Report a Bug</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                  Message
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`min-h-[150px] ${
                    theme === 'dark'
                      ? 'bg-white/10 border-white/20 text-white placeholder:text-white/50'
                      : 'bg-white/60 border-gray-200/50 text-gray-900 placeholder:text-gray-500'
                  }`}
                  placeholder="Tell us how we can help..."
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
              >
                <Send className="mr-2 w-5 h-5" />
                Send Message
              </Button>
            </form>
          </GlassCard>
        </motion.div>

        <div className="h-4" />
      </div>
    </div>
  );
}
