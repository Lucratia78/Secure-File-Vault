
import React from 'react';

export const LockIcon: React.FC<{className?: string}> = ({className = "w-5 h-5"}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v2H4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-2V6a4 4 0 00-4-4zm2 6V6a2 2 0 10-4 0v2h4z" clipRule="evenodd" />
  </svg>
);

export const UnlockIcon: React.FC<{className?: string}> = ({className = "w-5 h-5"}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path d="M10 2a4 4 0 00-4 4v2H4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-2V6a4 4 0 00-4-4zm2-1a2 2 0 00-2 2v2h2V3z" />
  </svg>
);

export const LogoIcon: React.FC<{className?: string}> = ({className = "w-10 h-10 text-accent"}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

export const GenerateKeyIcon: React.FC<{className?: string}> = ({className = "w-5 h-5"}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M11.3 2.043A8 8 0 1017.957 8.7a.75.75 0 00-1.06-1.06 6.5 6.5 0 11-5.596-5.596.75.75 0 001.06-1.061zM12.5 1a.75.75 0 00-1.5 0v3.5a.75.75 0 001.5 0V1zM10 3.75a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0V4.5a.75.75 0 01.75-.75zM7.5 1a.75.75 0 00-1.5 0v3.5a.75.75 0 001.5 0V1z" clipRule="evenodd" />
        <path d="M12.992 11.042a.75.75 0 01.75-.75h2.443a.75.75 0 010 1.5h-2.443a.75.75 0 01-.75-.75z" />
        <path fillRule="evenodd" d="M11.72 13.111a.75.75 0 01.988 0l1.464 1.463a.75.75 0 11-1.06 1.06l-1.465-1.463a.75.75 0 01.072-1.06z" clipRule="evenodd" />
    </svg>
);

export const CopyIcon: React.FC<{className?: string}> = ({className = "w-5 h-5"}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M7 3a1 1 0 011-1h6a1 1 0 011 1v1a1 1 0 01-1 1h-1v1a1 1 0 01-1 1H7a1 1 0 01-1-1V5H5a1 1 0 01-1-1V3a1 1 0 011-1h2zM6 5v1h4V5H6z" />
        <path d="M5 7a1 1 0 011-1h8a1 1 0 011 1v8a1 1 0 01-1 1H6a1 1 0 01-1-1V7z" />
    </svg>
);

export const DownloadIcon: React.FC<{className?: string}> = ({className = "w-5 h-5"}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 9.707a1 1 0 011.414 0L10 11.586l2.293-1.879a1 1 0 111.414 1.414l-3 2.5a1 1 0 01-1.414 0l-3-2.5a1 1 0 010-1.414z" clipRule="evenodd" />
        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v8a1 1 0 11-2 0V3a1 1 0 011-1z" clipRule="evenodd" />
    </svg>
);

export const UploadIcon: React.FC<{className?: string}> = ({className = "mx-auto h-12 w-12 text-text-secondary"}) => (
    <svg className={className} stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const FileIcon: React.FC<{className?: string}> = ({className = "mx-auto h-12 w-12 text-accent"}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
    </svg>
);

export const ErrorIcon: React.FC<{className?: string}> = ({className = "w-12 h-12 mx-auto text-red-500 mb-4"}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
