import React from 'react';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white fixed inset-0 z-50">
      <div className="loader flex justify-center items-center gap-4 mb-8" style={{ '--color': 'rgb(16, 185, 129)' } as React.CSSProperties}>
        <div className="circle flex items-center justify-center relative w-5 h-5 border-2 rounded-full bg-transparent" style={{ animation: 'circle-keys 2s ease-in-out infinite', borderColor: 'rgb(16, 185, 129)' }}>
          <div className="dot absolute w-4 h-4 rounded-full" style={{ backgroundColor: 'rgb(16, 185, 129)', animation: 'dot-keys 2s ease-in-out infinite' }} />
          <div className="outline absolute w-5 h-5 rounded-full" style={{ animation: 'outline-keys 2s ease-in-out infinite' }} />
        </div>
        <div className="circle flex items-center justify-center relative w-5 h-5 border-2 rounded-full bg-transparent" style={{ animation: 'circle-keys 2s ease-in-out infinite 0.3s', borderColor: 'rgb(16, 185, 129)' }}>
          <div className="dot absolute w-4 h-4 rounded-full" style={{ backgroundColor: 'rgb(16, 185, 129)', animation: 'dot-keys 2s ease-in-out infinite 0.3s' }} />
          <div className="outline absolute w-5 h-5 rounded-full" style={{ animation: 'outline-keys 2s ease-in-out infinite 1.2s' }} />
        </div>
        <div className="circle flex items-center justify-center relative w-5 h-5 border-2 rounded-full bg-transparent" style={{ animation: 'circle-keys 2s ease-in-out infinite 0.6s', borderColor: 'rgb(16, 185, 129)' }}>
          <div className="dot absolute w-4 h-4 rounded-full" style={{ backgroundColor: 'rgb(16, 185, 129)', animation: 'dot-keys 2s ease-in-out infinite 0.6s' }} />
          <div className="outline absolute w-5 h-5 rounded-full" style={{ animation: 'outline-keys 2s ease-in-out infinite 1.5s' }} />
        </div>
        <div className="circle flex items-center justify-center relative w-5 h-5 border-2 rounded-full bg-transparent" style={{ animation: 'circle-keys 2s ease-in-out infinite 0.9s', borderColor: 'rgb(16, 185, 129)' }}>
          <div className="dot absolute w-4 h-4 rounded-full" style={{ backgroundColor: 'rgb(16, 185, 129)', animation: 'dot-keys 2s ease-in-out infinite 0.9s' }} />
          <div className="outline absolute w-5 h-5 rounded-full" style={{ animation: 'outline-keys 2s ease-in-out infinite 1.8s' }} />
        </div>
      </div>
      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Personalizing Your Classroom...</p>
      
      <style jsx>{`
        @keyframes circle-keys {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes dot-keys {
          0% { transform: scale(1); }
          50% { transform: scale(0); }
          100% { transform: scale(1); }
        }
        @keyframes outline-keys {
          0% { transform: scale(0); outline: solid 20px rgb(16, 185, 129); outline-offset: 0; opacity: 1; }
          100% { transform: scale(1); outline: solid 0 transparent; outline-offset: 20px; opacity: 0; }
        }
      `}</style>
    </div>
  );
}

export default Loader;
