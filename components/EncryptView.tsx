
import React, { useState, useCallback } from 'react';
import { generateKey, exportKey, encryptFile } from '../services/cryptoService';
import FileDropzone from './FileDropzone';
import { CopyIcon, DownloadIcon, GenerateKeyIcon, LockIcon } from './Icon';
import type { Status } from '../types';

const EncryptView: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [key, setKey] = useState<string>('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string>('');
  const [isKeyGenerated, setIsKeyGenerated] = useState<boolean>(false);

  const handleGenerateKey = useCallback(async () => {
    try {
      const newKey = await generateKey();
      const exportedKey = await exportKey(newKey);
      setKey(exportedKey);
      setIsKeyGenerated(true);
      setError('');
    } catch (e) {
      setError('Failed to generate key. Please try again.');
      console.error(e);
    }
  }, []);

  const handleEncrypt = async () => {
    if (!file || !key) {
      setError('Please select a file and provide an encryption key.');
      return;
    }
    setStatus('processing');
    setError('');

    try {
      const encryptedData = await encryptFile(file, key);
      const blob = new Blob([encryptedData], { type: 'application/octet-stream' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${file.name}.enc`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setStatus('success');
    } catch (e) {
      setStatus('error');
      setError('Encryption failed. The key might be invalid or the file could not be read.');
      console.error(e);
    }
  };
  
  const copyKeyToClipboard = () => {
    navigator.clipboard.writeText(key).then(() => {
      // Maybe show a small success message
    }).catch(err => {
      console.error('Failed to copy key: ', err);
    });
  };

  const isEncryptDisabled = !file || !key || status === 'processing';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">Step 1: Generate or Provide Your Encryption Key</h2>
        <div className="flex flex-col sm:flex-row gap-4 mt-2">
          <button
            onClick={handleGenerateKey}
            className="w-full sm:w-auto flex-shrink-0 flex items-center justify-center px-4 py-2 bg-accent text-white font-semibold rounded-md hover:bg-blue-500 transition-colors duration-200 disabled:opacity-50"
          >
            <GenerateKeyIcon /> <span className="ml-2">Generate Secure Key</span>
          </button>
          <div className="relative w-full">
            <input
              type="text"
              value={key}
              onChange={(e) => {
                setKey(e.target.value);
                setIsKeyGenerated(false);
              }}
              placeholder="Or paste an existing key here"
              className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-text-primary placeholder-text-secondary focus:ring-2 focus:ring-accent focus:outline-none"
            />
            {key && (
               <button onClick={copyKeyToClipboard} className="absolute right-2 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary">
                  <CopyIcon />
               </button>
            )}
          </div>
        </div>
        {isKeyGenerated && (
            <div className="mt-3 p-3 bg-yellow-900/30 border border-yellow-700 text-yellow-300 text-sm rounded-md">
                <strong>IMPORTANT:</strong> Save this key! You will NOT be able to decrypt your file without it. Copy it or download it to a safe place.
            </div>
        )}
      </div>

      <div>
        <h2 className="text-lg font-semibold text-text-primary">Step 2: Select a File to Encrypt</h2>
        <FileDropzone onFileSelect={setFile} file={file} />
      </div>

      <div className="border-t border-border-color pt-6">
        <button
          onClick={handleEncrypt}
          disabled={isEncryptDisabled}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-md hover:bg-green-500 transition-colors duration-200 disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          {status === 'processing' ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Encrypting...
            </>
          ) : (
            <>
              <LockIcon />
              Encrypt File
            </>
          )}
        </button>
        {status === 'error' && <p className="text-red-400 mt-4 text-center">{error}</p>}
        {status === 'success' && <p className="text-green-400 mt-4 text-center">Encryption successful! Your download has started.</p>}
      </div>
    </div>
  );
};

export default EncryptView;
