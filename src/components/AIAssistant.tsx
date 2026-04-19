import React, { useState } from 'react';
import { describeScene } from '../lib/gemini';
import { Brain, Loader2, Sparkles, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AIAssistantProps {
  getFrame: () => string | null;
  onApplyVibe: (vibe: any) => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ getFrame, onApplyVibe }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ 
    description: string; 
    caption: string;
    visual_vibe?: any;
  } | null>(null);

  const analyze = async () => {
    const frame = getFrame();
    if (!frame) return;
    
    setLoading(true);
    const base64 = frame.split(',')[1];
    const data = await describeScene(base64);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="p-6 h-full flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <span className="label-micro text-white/40">Visual Intelligence</span>
        <div className="prompt-box min-h-[140px] flex items-center justify-center text-center p-4">
          <p className="font-serif italic text-sm text-soph-text-main line-clamp-4 leading-relaxed">
            {result ? result.description : '"The digital eye remains dormant. Transmit a signal to begin the neural curation process."'}
          </p>
        </div>
        <button 
          onClick={analyze}
          disabled={loading}
          className="w-full py-4 bg-white text-black font-bold text-[10px] tracking-[4px] uppercase hover:bg-opacity-90 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              SENSE TRANSMISSION
            </>
          )}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {result && !loading && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6"
          >
            {result.visual_vibe && (
              <div className="flex flex-col gap-3">
                <span className="label-micro">Suggested Aesthetic</span>
                <button 
                  onClick={() => onApplyVibe(result.visual_vibe)}
                  className="p-4 border border-soph-accent bg-white/5 flex flex-col items-center gap-2 group hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3 h-3 text-soph-accent" />
                    <span className="text-[10px] text-white uppercase tracking-widest">Apply AI Texture</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: result.visual_vibe.color }} />
                    <span className="text-[8px] text-soph-text-dim uppercase">{result.visual_vibe.chars} Mode</span>
                  </div>
                </button>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <span className="label-micro">Curation Note</span>
              <div className="bg-soph-surface border border-soph-border p-4 font-mono text-[11px] text-soph-text-dim leading-relaxed border-l-4 border-l-white">
                {result.caption}
              </div>
              <button 
                onClick={() => navigator.clipboard.writeText(result.caption)}
                className="text-[9px] text-soph-text-dim uppercase tracking-wider self-end hover:text-white transition-colors"
              >
                Copy Caption
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
