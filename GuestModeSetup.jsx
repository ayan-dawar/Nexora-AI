import React, { useState } from 'react';
import { Key, ExternalLink, AlertCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext.jsx';

export default function GuestModeSetup() {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const { setGuestKey } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (apiKey.trim()) {
      setGuestKey(apiKey.trim());
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="glass-card">
        <div className="flex items-start gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
            <Key size={24} className="text-primary" />
          </div>
          <div>
            <h2 className="heading-card text-white mb-2">Bring Your Own Key</h2>
            <p className="text-sm text-gray-300">
              To use Nexora AI as a guest, you'll need to provide your own API key. Your key is stored only in your browser session and never sent to our servers.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="apiKey" className="label-text text-white mb-2 block">
              API Key
            </label>
            <div className="relative">
              <input
                id="apiKey"
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-..."
                className="glass-input w-full pr-24"
                required
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-white transition-colors duration-200"
              >
                {showKey ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className="flex items-start gap-2 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
            <AlertCircle size={20} className="text-yellow-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-gray-300">
              <p className="font-medium text-white mb-1">Security Note</p>
              <p>Your API key is never stored on our servers. It exists only in your browser session and is cleared when you close the tab.</p>
            </div>
          </div>

          <button
            type="submit"
            className="glass-button-primary w-full"
          >
            Save Key for This Session
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-white/10">
          <h3 className="text-white font-medium mb-3 text-sm">How to get an API key:</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">1.</span>
              <span>Visit your AI provider's dashboard (OpenAI, Anthropic, etc.)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">2.</span>
              <span>Navigate to API Keys section</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">3.</span>
              <span>Create a new API key and copy it</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">4.</span>
              <span>Paste it above to start chatting</span>
            </li>
          </ul>
          <a
            href="https://platform.openai.com/api-keys"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-sm text-primary hover:text-primary/80 transition-colors duration-200"
          >
            OpenAI API Keys Documentation
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}