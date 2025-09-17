
import React, { useState } from 'react';
import { decryptFile } from '../services/cryptoService';
import FileDropzone from './FileDropzone';
import { UnlockIcon } from './Icon';
import type { Status } from '../types';

const DecryptView: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [key, setKey] = useState<string>('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string>('');

  const handleDecrypt = async () => {
    if (!file || !key) {
      setError('Please select an encrypted file and provide the decryption key.');
      return;
    }
    setStatus('processing');
    setError('');

    try {
      const decryptedData = await decryptFile(file, key);
      const originalName = file.name.endsWith('.enc') ? file.name.slice(0, -4) : `decrypted_${file.name}`;
      
      const blob = new Blob([decryptedData]);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = originalName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setStatus('success');
    } catch (e) {
      setStatus('error');
      setError('Decryption failed. The key is incorrect or the file is corrupted.');
      console.error(e);
    }
  };

  const isDecryptDisabled = !file || !key || status === 'processing';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">Step 1: Provide Your Decryption Key</h2>
        <div className="mt-2">
          <input
            type="text"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Paste your decryption key here"
            className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-text-primary placeholder-text-secondary focus:ring-2 focus:ring-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-text-primary">Step 2: Select a File to Decrypt (.enc)</h2>
        <FileDropzone onFileSelect={setFile} file={file} accept={{ 'application/octet-stream': ['.enc'] }}/>
      </div>

      <div className="border-t border-border-color pt-6">
        <button
          onClick={handleDecrypt}
          disabled={isDecryptDisabled}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-500 transition-colors duration-200 disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          {status === 'processing' ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Decrypting...
            </>
          ) : (
            <>
              <UnlockIcon />
              Decrypt File
            </>
          )}
        </button>
        {status === 'error' && <p className="text-red-400 mt-4 text-center">{error}</p>}
        {status === 'success' && <p className="text-green-400 mt-4 text-center">Decryption successful! Your download has started.</p>}
      </div>
    </div>
  );
};

export default DecryptView;
