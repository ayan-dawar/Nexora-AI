import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  Key, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight,
  Cpu,
  Network,
  Database,
  Lock,
  Check
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import AnimatedSection from '@/components/AnimatedSection.jsx';

const HomePage = () => {
  const parallaxRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.scrollY;
        parallaxRef.current.style.transform = `translate(-50%, calc(-50% + ${scrolled * 0.5}px))`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Brain className="w-5 h-5 text-white" />,
      title: "Emotional Intelligence",
      description: "An AI that understands context, tone, and intent, responding with nuanced empathy."
    },
    {
      icon: <Key className="w-5 h-5 text-white" />,
      title: "Bring Your Own Key",
      description: "Connect your own OpenAI or Anthropic keys for complete cost control and privacy."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-white" />,
      title: "Transparent Logic",
      description: "Every decision is traceable. We prioritize ethical boundaries and clear reasoning."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-white" />,
      title: "Multi-Model Architecture",
      description: "Seamlessly route tasks to the most efficient LLM based on complexity."
    }
  ];

  const technologies = [
    { title: "Neural Processing", icon: <Cpu className="w-6 h-6 mb-4 text-purple-400" />, desc: "Advanced context windows up to 200k tokens." },
    { title: "Vector Search", icon: <Database className="w-6 h-6 mb-4 text-blue-400" />, desc: "Sub-millisecond retrieval of historical context." },
    { title: "Edge Routing", icon: <Network className="w-6 h-6 mb-4 text-emerald-400" />, desc: "Global CDN distribution for instant responses." },
    { title: "Zero-Trust", icon: <Lock className="w-6 h-6 mb-4 text-amber-400" />, desc: "End-to-end encryption for all conversation data." }
  ];

  const faqs = [
    {
      q: "How does the BYOK (Bring Your Own Key) system work?",
      a: "You can securely input your own API keys from providers like OpenAI. We store them locally in your browser session or securely encrypted if you create an account. You only pay the provider for what you use."
    },
    {
      q: "Is my conversation data used for training?",
      a: "No. We have a strict zero-retention policy for training data. Your conversations are yours alone and are never used to train our base models."
    },
    {
      q: "What makes Nexora AI emotionally intelligent?",
      a: "We use a secondary evaluation layer that analyzes sentiment, urgency, and context before generating a response, ensuring the tone matches your needs perfectly."
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4" data-animate="hero">
        <div 
          ref={parallaxRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none will-change-transform" 
        />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <AnimatedSection animationType="textReveal" delay={0}>
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tight mb-8 text-balance">
              <span className="text-gradient">Forge the Unthinkable</span>
            </h1>
          </AnimatedSection>
          
          <AnimatedSection animationType="fadeInUp" delay={0.3}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 text-balance font-light">
              Experience the next frontier of human-computer interaction. 
              Minimalist design, infinite capabilities, complete control.
            </p>
          </AnimatedSection>
          
          <AnimatedSection animationType="scaleIn" delay={0.6}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/guest" className="glass-button glass-button-solid text-base px-8 py-3.5 w-full sm:w-auto">
                Get Started
              </Link>
              <a href="#features" className="glass-button text-base px-8 py-3.5 w-full sm:w-auto flex items-center justify-center gap-2">
                Explore Platform <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 2. Features Section */}
      <section id="features" className="py-32 px-4 relative scroll-mt-20" data-animate="features">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection animationType="fadeInUp" delay={0}>
            <div className="mb-20">
              <h2 className="text-3xl md:text-4xl font-medium mb-6 text-white">Core Capabilities</h2>
              <p className="text-muted-foreground text-lg max-w-2xl font-light">
                We stripped away the noise to focus on what matters: speed, intelligence, and privacy.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection staggerChildren={true} animationType="fadeInUp" className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div key={index} className="glass-panel rounded-2xl p-8 lg:p-10 group">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-white/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-medium mb-3 text-white">{feature.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* 3. Technology Section */}
      <section id="technology" className="py-32 px-4 relative scroll-mt-20 border-t border-white/5" data-animate="technology">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent top-0" />
        <div className="max-w-6xl mx-auto">
          <AnimatedSection animationType="fadeInUp" delay={0}>
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-medium mb-6 text-white">The Engine Room</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
                Built on a foundation of modern, highly-optimized infrastructure designed for massive scale.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection staggerChildren={true} animationType="scaleIn" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {technologies.map((tech, index) => (
              <div key={index} className="glass-panel rounded-2xl p-8 text-center flex flex-col items-center">
                {tech.icon}
                <h3 className="text-lg font-medium text-white mb-2">{tech.title}</h3>
                <p className="text-sm text-muted-foreground font-light">{tech.desc}</p>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* 4. Pricing Section */}
      <section id="pricing" className="py-32 px-4 relative scroll-mt-20 border-t border-white/5" data-animate="pricing">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection animationType="fadeInUp" delay={0}>
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-medium mb-6 text-white">Simple Pricing</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
                No hidden fees. Pay for what you use, or bring your own keys for ultimate flexibility.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection staggerChildren={true} animationType="scaleIn" className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Starter Plan */}
            <div className="glass-panel rounded-3xl p-10 flex flex-col h-full">
              <h3 className="text-2xl font-medium text-white mb-2">BYOK Guest</h3>
              <p className="text-muted-foreground font-light mb-6">Perfect for developers and power users.</p>
              <div className="mb-8">
                <span className="text-5xl font-semibold text-white">$0</span>
                <span className="text-muted-foreground"> / forever</span>
              </div>
              <ul className="flex flex-col gap-4 mb-10 flex-1">
                {['Use your own API keys', 'Local browser storage', 'No account required', 'Standard inference speed'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground font-light">
                    <Check className="w-5 h-5 text-white/50 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              <Link to="/guest" className="glass-button w-full py-4 text-center mt-auto">
                Start as Guest
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="glass-panel rounded-3xl p-10 flex flex-col h-full relative overflow-hidden border-primary/30 bg-primary/5">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-purple-500 to-blue-500" />
              <h3 className="text-2xl font-medium text-white mb-2">Nexora Pro</h3>
              <p className="text-muted-foreground font-light mb-6">Managed infrastructure with priority access.</p>
              <div className="mb-8">
                <span className="text-5xl font-semibold text-white">$20</span>
                <span className="text-muted-foreground"> / month</span>
              </div>
              <ul className="flex flex-col gap-4 mb-10 flex-1">
                {['No API keys required', 'Sync history across devices', 'Priority inference speed', 'Early access to new models', 'Custom instructions'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white font-light">
                    <Check className="w-5 h-5 text-primary shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              <Link to="/login" className="glass-button glass-button-solid w-full py-4 text-center mt-auto">
                Subscribe Now
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 5. Help/FAQ Section */}
      <section id="help" className="py-32 px-4 relative scroll-mt-20 border-t border-white/5" data-animate="help">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection animationType="fadeInUp" delay={0}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-medium mb-6 text-white">Common Questions</h2>
            </div>
          </AnimatedSection>

          <AnimatedSection animationType="fadeInUp" delay={0.2}>
            <div className="glass-panel rounded-2xl p-6 md:p-10">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-white/10">
                    <AccordionTrigger className="text-left text-lg font-medium text-white hover:no-underline hover:text-primary transition-colors py-6">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground font-light leading-relaxed pb-6 text-base">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </AnimatedSection>
        </div>
      </section>
      
      {/* Footer minimal */}
      <footer className="py-12 text-center border-t border-white/5">
        <p className="text-sm text-muted-foreground font-light">
          © {new Date().getFullYear()} Nexora AI. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default HomePage;