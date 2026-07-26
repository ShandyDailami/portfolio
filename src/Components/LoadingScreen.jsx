import { useState, useEffect } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 300)
          return 100;
        }
        return prev + 2;
      });
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-center items-center bg-[#FFDE59] transition-opacity duration-500">
      <div className="w-11/12 max-w-md bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center">

        <span className="bg-[#5CE1E6] px-3 py-1 text-xs font-black uppercase border-2 border-black inline-block mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          System Initializing...
        </span>

        <h2 className="text-2xl font-black text-black mb-2 tracking-tight">
          SHANDY.DEV
        </h2>

        <div className="w-full bg-gray-200 border-2 border-black p-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-3">
          <div
            className="h-6 bg-[#FF5757] border-r-2 border-black transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between items-center text-sm font-black text-black">
          <span>LOADING</span>
          <span>{progress}%</span>
        </div>

      </div>
    </div>
  );
}