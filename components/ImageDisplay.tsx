
import React from 'react';
import LoadingSpinner from './LoadingSpinner';

interface ImageDisplayProps {
  generatedImage: string | null;
  isLoading: boolean;
  prompt: string;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ generatedImage, isLoading, prompt }) => {
  const getAspectRatioClass = (aspectRatio: string | undefined) => {
    switch (aspectRatio) {
      case '16:9': return 'aspect-video';
      case '9:16': return 'aspect-[9/16]';
      case '4:3': return 'aspect-[4/3]';
      case '3:4': return 'aspect-[3/4]';
      case '1:1':
      default:
        return 'aspect-square';
    }
  };

  return (
    <div className={`w-full max-w-2xl mx-auto bg-slate-800/50 rounded-2xl shadow-lg flex items-center justify-center transition-all duration-300 ${getAspectRatioClass(undefined)}`}>
      {isLoading ? (
        <div className="flex flex-col items-center gap-4 text-slate-400">
          <LoadingSpinner className="w-12 h-12" />
          <p className="text-lg">Conjuring your vision...</p>
        </div>
      ) : generatedImage ? (
        <img 
          src={generatedImage} 
          alt={prompt || "Generated image"}
          className="rounded-2xl w-full h-full object-contain"
        />
      ) : (
        <div className="text-center text-slate-500 p-8">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l-1.586-1.586a2 2 0 010-2.828L14 8" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <h3 className="mt-4 text-xl font-semibold text-slate-400">Your masterpiece awaits</h3>
            <p className="mt-1 text-sm">Enter a prompt and click 'Generate' to see the magic happen.</p>
        </div>
      )}
    </div>
  );
};

export default ImageDisplay;
