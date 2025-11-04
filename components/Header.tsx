
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface">
        Manga Panel <span className="text-primary">Analyzer AI</span>
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-on-surface-secondary">
        Upload your manhwa or manga panels to get detailed, factual analysis. The AI extracts text, describes visuals, and understands the right-to-left flow.
      </p>
    </header>
  );
};
