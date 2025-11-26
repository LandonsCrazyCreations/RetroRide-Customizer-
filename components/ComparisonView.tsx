import React from 'react';

interface ComparisonViewProps {
  originalImage: string;
  modifiedImage: string | null;
  isLoading: boolean;
  onReset: () => void;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ 
  originalImage, 
  modifiedImage, 
  isLoading,
  onReset
}) => {
  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
      {/* Original */}
      <div className="relative group rounded-2xl overflow-hidden bg-slate-900 shadow-xl border border-slate-700">
        <div className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur px-3 py-1 rounded-full border border-slate-600">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Original</span>
        </div>
        <img 
          src={originalImage} 
          alt="Original Car" 
          className="w-full h-auto object-cover min-h-[300px]" 
        />
         <button 
            onClick={onReset}
            className="absolute top-4 right-4 z-20 p-2 bg-slate-900/80 hover:bg-red-500/80 text-white rounded-full transition-colors border border-slate-600 hover:border-red-400"
            title="Remove image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
      </div>

      {/* Result */}
      <div className={`relative rounded-2xl overflow-hidden bg-slate-800 shadow-xl border border-slate-700 flex items-center justify-center min-h-[300px] ${!modifiedImage && !isLoading ? 'lg:border-dashed lg:bg-slate-800/50' : ''}`}>
        <div className="absolute top-4 left-4 z-10 bg-orange-600/90 backdrop-blur px-3 py-1 rounded-full border border-orange-400/50">
          <span className="text-xs font-bold text-white uppercase tracking-wider">Customized</span>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 border-4 border-slate-600 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-orange-500 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <p className="text-orange-400 font-medium animate-pulse">Designing your custom ride...</p>
          </div>
        ) : modifiedImage ? (
          <div className="relative w-full h-full group">
            <img 
              src={modifiedImage} 
              alt="Modified Car" 
              className="w-full h-auto object-cover" 
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
               <a 
                 href={modifiedImage} 
                 download="retro-ride-custom.png"
                 className="px-6 py-3 bg-white text-slate-900 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-all shadow-lg hover:scale-105"
               >
                 Download Image
               </a>
            </div>
          </div>
        ) : (
          <div className="text-center p-8 text-slate-500">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mx-auto mb-3 opacity-50">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
            </svg>
            <p className="text-sm">Your customized version will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};
