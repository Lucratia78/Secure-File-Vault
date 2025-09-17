
import React, { useCallback, useState } from 'react';
import { UploadIcon, FileIcon } from './Icon';

interface FileDropzoneProps {
  onFileSelect: (file: File | null) => void;
  file: File | null;
  accept?: { [key: string]: string[] };
}

const FileDropzone: React.FC<FileDropzoneProps> = ({ onFileSelect, file, accept }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
        onFileSelect(files[0]);
    }
  };

  const removeFile = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onFileSelect(null);
  };
  
  const openFileDialog = () => {
    document.getElementById('fileInput')?.click();
  }

  return (
    <div
      onClick={openFileDialog}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      className={`mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-border-color border-dashed rounded-md cursor-pointer transition-colors duration-200 ${
        isDragOver ? 'border-accent bg-primary' : 'hover:border-gray-500'
      }`}
    >
        <input 
            id="fileInput" 
            type="file" 
            className="hidden" 
            onChange={handleFileChange}
            accept={accept ? Object.values(accept).flat().join(',') : undefined}
        />
        {file ? (
            <div className="text-center">
                <FileIcon />
                <p className="mt-2 text-text-primary">{file.name}</p>
                <p className="text-xs text-text-secondary">{(file.size / 1024).toFixed(2)} KB</p>
                <button
                    onClick={removeFile}
                    className="mt-2 text-sm text-red-400 hover:text-red-300 font-semibold"
                >
                    Remove File
                </button>
            </div>
        ) : (
            <div className="space-y-1 text-center">
                <UploadIcon />
                <div className="flex text-sm text-text-secondary">
                    <p className="pl-1">Drag and drop a file here, or click to select a file</p>
                </div>
            </div>
        )}
    </div>
  );
};

export default FileDropzone;
