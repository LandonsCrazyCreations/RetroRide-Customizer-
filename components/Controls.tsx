import React, { useState } from 'react';

interface ControlsProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
  hasImage: boolean;
}

const PRESET_PROMPTS = [
  "Convert to a convertible top down",
  "Paint the car metallic midnight blue",
  "Add glowing neon racing stripes",
  "Park it on a futuristic cyberpunk street",
  "Make it look like a vintage 1950s photo",
  "Add a massive supercharger engine",
  "Change the wheels to gold rims"
];

export const Controls: React.FC<ControlsProps> = ({ onGenerate, isLoading, hasImage }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && hasImage) {
      onGenerate(prompt);
    }
  };

  const handlePresetClick = (preset: string) => {
    setPrompt(preset);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 md:p-6 bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 z-40">
      <div className="max-w-4xl mx-auto flex flex-col gap-4">
        
        {/* Presets - Horizontal Scroll */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar mask-linear-fade">
          {PRESET_PROMPTS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handlePresetClick(p)}
              disabled={isLoading || !hasImage}
              className="whitespace-nowrap px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-sm hover:bg-slate-700 hover:text-white hover:border-slate-500 transition-colors disabled:opacity-50"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSubmit} className="relative w-full flex items-center gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isLoading || !hasImage}
              placeholder={hasImage ? "Describe how to customize the car..." : "Upload an image first"}
              className="w-full h-14 pl-6 pr-4 bg-slate-950/50 border border-slate-700 rounded-full focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 text-white placeholder-slate-500 transition-all shadow-inner disabled:cursor-not-allowed disabled:bg-slate-900"
            />
          </div>
          
          <button
            type="submit"
            disabled={!prompt.trim() || isLoading || !hasImage}
            className={`h-14 px-8 rounded-full font-bold text-white transition-all transform active:scale-95 shadow-lg
              ${!prompt.trim() || isLoading || !hasImage
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 shadow-orange-500/25 hover:shadow-orange-500/40'
              }`}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Generate
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path d="M15.98 1.804a1 1 0 00-1.96 0l-.24 1.192a1 1 0 01-.784.785l-1.192.238a1 1 0 000 1.962l1.192.238a1 1 0 01.785.785l.238 1.192a1 1 0 001.962 0l.238-1.192a1 1 0 01.785-.785l1.192-.238a1 1 0 000-1.962l-1.192-.238a1 1 0 01-.785-.785l-.238-1.192zM6.949 5.684a1 1 0 00-1.898 0l-.683 3.418a1 1 0 01-.79 .79l-3.418.683a1 1 0 000 1.898l3.418.683a1 1 0 01.79.79l.683 3.418a1 1 0 001.898 0l.683-3.418a1 1 0 01.79-.79l3.418-.683a1 1 0 000-1.898l-3.418-.683a1 1 0 01-.79-.79l-.683-3.418z" />
                </svg>
              </span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
