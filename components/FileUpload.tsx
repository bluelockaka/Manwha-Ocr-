
import React, { useCallback, useState } from 'react';
import type { PanelFile } from '../types';

interface FileUploadProps {
  onFilesChange: (files: PanelFile[]) => void;
}

const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
  });

export const FileUpload: React.FC<FileUploadProps> = ({ onFilesChange }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = useCallback(async (acceptedFiles: FileList | null) => {
    if (!acceptedFiles || acceptedFiles.length === 0) return;

    const filePromises = Array.from(acceptedFiles)
      .filter(file => file.type.startsWith('image/'))
      .map(async (file) => {
        const base64 = await fileToBase64(file);
        return {
          id: `${file.name}-${file.lastModified}`,
          file,
          previewUrl: URL.createObjectURL(file),
          base64,
        };
      });

    const panelFiles = await Promise.all(filePromises);
    onFilesChange(panelFiles);
  }, [onFilesChange]);

  const onDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault(); // Necessary to allow dropping
  };

  const onDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  };

  return (
    <div className="bg-surface rounded-lg p-6">
      <label
        htmlFor="file-upload"
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
        className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300
          ${isDragging ? 'border-primary bg-primary/10' : 'border-gray-600 hover:border-gray-500 hover:bg-gray-800/50'}`}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <svg className="w-8 h-8 mb-4 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
          </svg>
          <p className="mb-2 text-sm text-on-surface-secondary"><span className="font-semibold text-on-surface">Click to upload</span> or drag and drop</p>
          <p className="text-xs text-on-surface-secondary">PNG, JPG, WEBP, etc.</p>
        </div>
        <input id="file-upload" type="file" multiple accept="image/*" className="hidden" onChange={onFileChange} />
      </label>
    </div>
  );
};
