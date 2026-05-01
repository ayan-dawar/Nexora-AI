import React from 'react';
import { X, Shield, Brain, TrendingUp, Lock, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TransparencyPanel({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full md:w-[480px] backdrop-blur-xl bg-[#0a0a0a]/95 border-l border-white/10 z-50 overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-section text-white">Transparency & Ethics</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-lg transition-all duration-200"
                >
                  <X size={24} className="text-white" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="glass-card">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Brain size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="heading-card text-white mb-2">Reasoning Process</h3>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        Every response is generated through a multi-step reasoning process. I analyze your query, consider context, evaluate multiple perspectives, and formulate a response that balances accuracy with empathy.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="glass-card">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <TrendingUp size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="heading-card text-white mb-2">Confidence Levels</h3>
                      <p className="text-sm text-gray-300 leading-relaxed mb-3">
                        I provide confidence scores for my responses to help you understand the reliability of the information.
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">High Confidence</span>
                          <span className="text-primary font-medium">85-100%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">Medium Confidence</span>
                          <span className="text-yellow-400 font-medium">60-84%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">Low Confidence</span>
                          <span className="text-red-400 font-medium">Below 60%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glass-card">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Shield size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="heading-card text-white mb-2">Ethical Guidelines</h3>
                      <p className="text-sm text-gray-300 leading-relaxed mb-3">
                        My responses follow a value-based decision framework:
                      </p>
                      <ul className="space-y-2 text-sm text-gray-300">
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>Prioritize user wellbeing and safety</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>Maintain honesty and transparency</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>Respect privacy and data protection</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>Promote fairness and inclusivity</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="glass-card">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Lock size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="heading-card text-white mb-2">Data Handling</h3>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        Your conversations are stored securely and encrypted. For guest users with BYOK (Bring Your Own Key), API keys are never stored on our servers and exist only in your browser session.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="glass-card">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Heart size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="heading-card text-white mb-2">Emotional Intelligence</h3>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        I express emotions through tone and indicators (😊 happy, 🤔 thoughtful, 💡 curious, 🤝 empathetic) to create more natural, human-like interactions while maintaining professional boundaries.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}