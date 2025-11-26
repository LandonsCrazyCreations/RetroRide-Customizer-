import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ComparisonView } from './components/ComparisonView';
import { Controls } from './components/Controls';
import { ProcessedImage, AppStatus } from './types';
import { editImageWithGemini } from './services/geminiService';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ProcessedImage | null>(null);
  const [modifiedImageUrl, setModifiedImageUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleImageSelected = useCallback((image: ProcessedImage) => {
    setOriginalImage(image);
    setModifiedImageUrl(null);
    setStatus(AppStatus.IDLE);
    setErrorMsg(null);
  }, []);

  const handleReset = useCallback(() => {
    setOriginalImage(null);
    setModifiedImageUrl(null);
    setStatus(AppStatus.IDLE);
    setErrorMsg(null);
  }, []);

  const handleGenerate = useCallback(async (prompt: string) => {
    if (!originalImage) return;

    setStatus(AppStatus.PROCESSING);
    setErrorMsg(null);

    try {
      const result = await editImageWithGemini(
        originalImage.rawBase64,
        originalImage.mimeType,
        prompt
      );

      if (result.imageUrl) {
        setModifiedImageUrl(result.imageUrl);
        setStatus(AppStatus.SUCCESS);
      } else if (result.text) {
        // Fallback if the model returns text instead of an image (e.g. refusal or chat)
        setErrorMsg(`The model responded with text: "${result.text}"`);
        setStatus(AppStatus.ERROR);
      } else {
        setErrorMsg("No image was generated. Please try a different prompt.");
        setStatus(AppStatus.ERROR);
      }
    } catch (error) {
      console.error(error);
      setErrorMsg("Failed to process the image. Please try again.");
      setStatus(AppStatus.ERROR);
    }
  }, [originalImage]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-orange-500/30 pb-32">
      <Header />

      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-8 space-y-10">
        
        {/* Hero Text */}
        {!originalImage && (
          <div className="text-center py-10 space-y-4 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Reimagine Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Classic</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Upload a photo of any car and use AI to customize it. Change paint, add body kits, or transport it to a new era instantly.
            </p>
          </div>
        )}

        {/* Workspace */}
        <div className="w-full">
          {!originalImage ? (
            <div className="max-w-2xl mx-auto">
               <ImageUploader onImageSelected={handleImageSelected} />
               <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                  {/* Decorative placeholder thumbnails to show potential */}
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="aspect-square rounded-lg bg-slate-800 overflow-hidden">
                       <img 
                        src={`https://picsum.photos/seed/car${i}/200`} 
                        alt="Demo" 
                        className="w-full h-full object-cover" 
                        loading="lazy"
                      />
                    </div>
                  ))}
               </div>
            </div>
          ) : (
            <ComparisonView 
              originalImage={originalImage.dataUrl}
              modifiedImage={modifiedImageUrl}
              isLoading={status === AppStatus.PROCESSING}
              onReset={handleReset}
            />
          )}
        </div>

        {/* Error Feedback */}
        {errorMsg && (
          <div className="max-w-4xl mx-auto p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-200 flex items-center gap-3">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 flex-shrink-0">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
             <p>{errorMsg}</p>
          </div>
        )}

      </main>

      <Controls 
        onGenerate={handleGenerate}
        isLoading={status === AppStatus.PROCESSING}
        hasImage={!!originalImage}
      />
    </div>
  );
};

export default App;
