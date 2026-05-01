import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Key, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const GuestLoginPage = () => {
  const [apiKey, setApiKey] = useState('');
  const navigate = useNavigate();

  const handleStart = (e) => {
    e.preventDefault();
    if (apiKey.trim()) {
      // In a real app, we'd store this in session storage or context
      sessionStorage.setItem('guestApiKey', apiKey);
      navigate('/chat-guest');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-3xl p-8 md:p-12 w-full max-w-md relative z-10"
      >
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 border border-white/20">
            <Key className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Guest Access</h1>
          <p className="text-muted-foreground">Bring your own API key to start chatting immediately.</p>
        </div>

        <form onSubmit={handleStart} className="flex flex-col gap-6">
          <div className="space-y-2">
            <label htmlFor="apiKey" className="text-sm font-medium text-gray-300">
              OpenAI API Key
            </label>
            <input
              id="apiKey"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              required
            />
            <p className="text-xs text-muted-foreground mt-2">
              Your key is stored locally in your browser and never sent to our servers.
            </p>
          </div>

          <button 
            type="submit"
            className="glass-button glass-button-solid w-full flex items-center justify-center gap-2 py-3"
          >
            Start Chatting <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Want to save your conversations? <Link to="/login" className="text-white hover:underline">Log in instead</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default GuestLoginPage;