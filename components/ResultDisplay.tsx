import React from 'react';
import { Loader } from './Loader';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';


interface ResultDisplayProps {
  title: string;
  content: string;
  isLoading: boolean;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ title, content, isLoading }) => {
  if (isLoading) {
    return (
        <div className="bg-surface rounded-lg p-6 min-h-[200px] flex flex-col justify-center items-center">
            <Loader />
            <p className="text-on-surface-secondary mt-4">Generating {title}...</p>
        </div>
    );
  }

  if (!content) {
    return null; // Don't render anything if there's no content and not loading
  }

  return (
    <div className="bg-surface rounded-lg p-6">
      <h3 className="text-xl font-semibold mb-4 text-on-surface">{title}</h3>
      <div className="prose prose-invert max-w-none prose-p:text-on-surface-secondary prose-li:text-on-surface-secondary prose-headings:text-on-surface prose-strong:text-on-surface">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {content}
        </ReactMarkdown>
      </div>
    </div>
  );
};
