
import React from 'react';
import type { PanelFile } from '../types';

interface PanelPreviewProps {
  file: PanelFile;
}

export const PanelPreview: React.FC<PanelPreviewProps> = ({ file }) => {
  return (
    <div className="relative aspect-w-2 aspect-h-3 group overflow-hidden rounded-md">
      <img
        src={file.previewUrl}
        alt={file.file.name}
        className="object-cover w-full h-full"
        onLoad={() => URL.revokeObjectURL(file.previewUrl)}
      />
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-end p-1">
        <p className="text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity truncate">{file.file.name}</p>
      </div>
    </div>
  );
};
