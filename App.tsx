
import React, { useState, useEffect } from 'react';
import { Tab } from './types';
import EncryptView from './components/EncryptView';
import DecryptView from './components/DecryptView';
import { LockIcon, UnlockIcon, LogoIcon, ErrorIcon } from './components/Icon';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Encrypt);
  const [isCryptoSupported, setIsCryptoSupported] = useState(true);

  useEffect(() => {
    if (!window.crypto || !window.crypto.subtle) {
      setIsCryptoSupported(false);
    }
  }, []);


  const renderView = () => {
    switch (activeTab) {
      case Tab.Encrypt:
        return <EncryptView />;
      case Tab.Decrypt:
        return <DecryptView />;
      default:
        return <EncryptView />;
    }
  };

  const TabButton: React.FC<{ tab: Tab; label: string; icon: JSX.Element }> = ({ tab, label, icon }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex items-center justify-center w-full px-4 py-3 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-secondary focus:ring-accent ${
        activeTab === tab ? 'bg-accent text-white' : 'bg-secondary text-text-secondary hover:bg-border-color hover:text-text-primary'
      }`}
    >
      {icon}
      <span className="ml-2">{label}</span>
    </button>
  );

  const InsecureContextError = () => (
    <div className="p-6 md:p-8 text-center">
      <ErrorIcon />
      <h2 className="text-2xl font-bold text-red-400 mb-2">Security Error</h2>
      <p className="text-text-secondary">
        This application cannot run in an insecure environment.
      </p>
      <p className="text-text-secondary mt-2">
        Please access this page using HTTPS to use the file encryption features.
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-primary font-sans flex items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <LogoIcon />
            <h1 className="text-4xl font-bold text-text-primary tracking-tight">Secure File Vault</h1>
          </div>
          <p className="text-text-secondary">Client-side file encryption for ultimate privacy.</p>
        </header>

        <main className="bg-secondary rounded-lg shadow-2xl border border-border-color overflow-hidden">
          {isCryptoSupported ? (
            <>
              <div className="p-4 bg-primary border-b border-border-color">
                <div className="grid grid-cols-2 gap-4">
                  <TabButton tab={Tab.Encrypt} label="Encrypt" icon={<LockIcon />} />
                  <TabButton tab={Tab.Decrypt} label="Decrypt" icon={<UnlockIcon />} />
                </div>
              </div>
              
              <div className="p-6 md:p-8">
                {renderView()}
              </div>
            </>
          ) : (
            <InsecureContextError />
          )}
        </main>

        <footer className="text-center mt-8 text-xs text-text-secondary">
          <p>&copy; {new Date().getFullYear()} Secure File Vault. All operations are performed locally in your browser.</p>
          <p>Your files are never uploaded to any server.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
