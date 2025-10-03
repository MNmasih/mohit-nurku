
import React, { useState, useCallback } from 'react';
import { AspectRatio } from './types';
import { generateImage } from './services/geminiService';
import PromptInput from './components/PromptInput';
import ImageDisplay from './components/ImageDisplay';
import ErrorMessage from './components/ErrorMessage';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateImage = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageUrl = await generateImage(prompt, aspectRatio);
      setGeneratedImage(imageUrl);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [prompt, aspectRatio, isLoading]);

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <main className="container mx-auto max-w-4xl flex flex-col items-center gap-10">
        <header className="text-center w-full">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600 tracking-tight">
            Imaginarium AI
          </h1>
          <p className="mt-3 text-lg text-slate-400 max-w-xl mx-auto">
            Bring your wildest ideas to life. Describe anything you can imagine, and watch our AI create a stunning visual masterpiece for you.
          </p>
        </header>

        <div className="w-full space-y-8">
          <PromptInput
            prompt={prompt}
            setPrompt={setPrompt}
            aspectRatio={aspectRatio}
            setAspectRatio={setAspectRatio}
            isLoading={isLoading}
            onSubmit={handleGenerateImage}
          />
          
          {error && <ErrorMessage message={error} />}

          <ImageDisplay 
            generatedImage={generatedImage} 
            isLoading={isLoading} 
            prompt={prompt}
          />
        </div>

        <footer className="text-center text-slate-600 mt-8">
            <p>&copy; {new Date().getFullYear()} Imaginarium AI. Powered by Google Gemini.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
