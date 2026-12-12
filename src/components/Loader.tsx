// src/components/Loader.tsx
import React from 'react';

// Composant Loader réutilisable avec DaisyUI
const Loader: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-8">
      {/* DaisyUI : spinner avec différentes tailles */}
      <div className="flex flex-col items-center gap-3">
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="text-sm text-gray-500">Chargement en cours...</p>
      </div>
    </div>
  );
};

export default Loader;