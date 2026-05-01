import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Info } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext.jsx';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import IntegratedAiChat from '@/components/integrated-ai-chat.jsx';
import TransparencyPanel from '@/components/TransparencyPanel.jsx';
import GuestModeSetup from '@/components/GuestModeSetup.jsx';

export default function ChatbotPage() {
  const { isGuestMode, guestApiKey, currentUser } = useAuth();
  const [showTransparency, setShowTransparency] = useState(false);

  const showGuestSetup = isGuestMode && !guestApiKey;

  return (
    <>
      <Helmet>
        <title>Chat - Nexora AI</title>
        <meta name="description" content="Chat with Nexora AI - emotionally intelligent conversations with transparency and ethics." />
      </Helmet>

      <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
        <Header />

        <main className="flex-1 flex flex-col">
          {showGuestSetup ? (
            <div className="flex-1 flex items-center justify-center py-12">
              <GuestModeSetup />
            </div>
          ) : (
            <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full px-4 py-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="heading-section text-white mb-2">Chat with Nexora AI</h1>
                  <p className="text-gray-400 text-sm">
                    {isGuestMode ? 'Guest Mode - Using your API key' : `Welcome back, ${currentUser?.name || currentUser?.email || 'User'}`}
                  </p>
                </div>
                <button
                  onClick={() => setShowTransparency(true)}
                  className="glass-button flex items-center gap-2"
                  title="View transparency & ethics"
                >
                  <Info size={18} />
                  <span className="hidden sm:inline">Transparency</span>
                </button>
              </div>

              <div className="flex-1 glass-card p-0 overflow-hidden flex flex-col">
                <IntegratedAiChat />
              </div>

              <div className="mt-4 p-4 rounded-xl bg-primary/10 border border-primary/20">
                <p className="text-sm text-gray-300">
                  💡 <span className="font-medium text-white">Tip:</span> Nexora AI expresses emotions through indicators like 😊 (happy), 🤔 (thoughtful), 💡 (curious), and 🤝 (empathetic) for more natural conversations.
                </p>
              </div>
            </div>
          )}
        </main>

        <Footer />

        <TransparencyPanel
          isOpen={showTransparency}
          onClose={() => setShowTransparency(false)}
        />
      </div>
    </>
  );
}