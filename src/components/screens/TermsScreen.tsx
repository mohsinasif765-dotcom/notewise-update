import { motion } from 'motion/react';
import { ArrowLeft, FileText } from 'lucide-react';
import { GlassCard } from '../GlassCard';
import { useTheme } from '../../contexts/ThemeContext';
import { ScrollArea } from '../ui/scroll-area';

interface TermsScreenProps {
  onBack: () => void;
}

export function TermsScreen({ onBack }: TermsScreenProps) {
  const { theme } = useTheme();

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
              Terms & Conditions
            </h1>
            <p className={theme === 'dark' ? 'text-white/70' : 'text-gray-600'}>
              Last updated: October 31, 2024
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard className="p-6 mb-6">
            <ScrollArea className="h-[60vh]">
              <div className="space-y-6 pr-4">
                <section>
                  <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    1. Acceptance of Terms
                  </h3>
                  <p className={`leading-relaxed ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                    By accessing and using NoteWise AI, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                  </p>
                </section>

                <section>
                  <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    2. Use License
                  </h3>
                  <p className={`leading-relaxed ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                    Permission is granted to temporarily use NoteWise AI for personal, non-commercial purposes only. This is the grant of a license, not a transfer of title, and under this license you may not:
                  </p>
                  <ul className={`list-disc list-inside mt-2 space-y-1 ${theme === 'dark' ? 'text-white/70' : 'text-gray-600'}`}>
                    <li>Modify or copy the materials</li>
                    <li>Use the materials for any commercial purpose</li>
                    <li>Attempt to decompile or reverse engineer any software</li>
                    <li>Remove any copyright or other proprietary notations</li>
                  </ul>
                </section>

                <section>
                  <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    3. Credits System
                  </h3>
                  <p className={`leading-relaxed ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                    NoteWise AI operates on a credit-based system. Credits are required to use AI-powered features. Free users receive 50 credits daily. Purchased credits do not expire but are non-refundable except as required by law.
                  </p>
                </section>

                <section>
                  <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    4. User Content
                  </h3>
                  <p className={`leading-relaxed ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                    You retain all rights to the content you upload to NoteWise AI. By uploading content, you grant us the right to process and analyze it using AI technology to provide our services. We do not claim ownership of your content.
                  </p>
                </section>

                <section>
                  <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    5. Prohibited Activities
                  </h3>
                  <p className={`leading-relaxed ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                    You agree not to engage in any of the following prohibited activities:
                  </p>
                  <ul className={`list-disc list-inside mt-2 space-y-1 ${theme === 'dark' ? 'text-white/70' : 'text-gray-600'}`}>
                    <li>Violating laws or regulations</li>
                    <li>Infringing on intellectual property rights</li>
                    <li>Uploading malicious code or viruses</li>
                    <li>Attempting to gain unauthorized access</li>
                    <li>Interfering with the service's operation</li>
                  </ul>
                </section>

                <section>
                  <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    6. AI-Generated Content
                  </h3>
                  <p className={`leading-relaxed ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                    AI-generated summaries, translations, and other content are provided for informational purposes only. While we strive for accuracy, we cannot guarantee that all AI-generated content is completely accurate or error-free.
                  </p>
                </section>

                <section>
                  <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    7. Termination
                  </h3>
                  <p className={`leading-relaxed ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                    We may terminate or suspend your account and access to the service immediately, without prior notice or liability, for any reason, including breach of these Terms.
                  </p>
                </section>

                <section>
                  <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    8. Limitation of Liability
                  </h3>
                  <p className={`leading-relaxed ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                    In no event shall NoteWise AI, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages.
                  </p>
                </section>

                <section>
                  <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    9. Changes to Terms
                  </h3>
                  <p className={`leading-relaxed ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                    We reserve the right to modify or replace these Terms at any time. It is your responsibility to check these Terms periodically for changes. Your continued use of the Service following the posting of any changes constitutes acceptance of those changes.
                  </p>
                </section>

                <section>
                  <h3 className={`mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    10. Contact Us
                  </h3>
                  <p className={`leading-relaxed ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>
                    If you have any questions about these Terms, please contact us at support@notewiseai.com
                  </p>
                </section>
              </div>
            </ScrollArea>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
