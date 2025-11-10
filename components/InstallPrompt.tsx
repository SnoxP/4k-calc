import React from 'react';
import { DesktopMobileIcon } from './Icons';

interface InstallPromptProps {
  onInstall: () => void;
  onDismiss: () => void;
}

export const InstallPrompt: React.FC<InstallPromptProps> = ({ onInstall, onDismiss }) => {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="install-title">
      <div className="bg-gray-800 border border-purple-500/50 rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center animate-fade-in-scale">
        <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-purple-900/50 text-purple-300 mb-6">
          <DesktopMobileIcon className="h-12 w-12" />
        </div>
        <h2 id="install-title" className="text-2xl font-bold text-white mb-2">Instalar Aplicativo</h2>
        <p className="text-gray-400 mb-6">Leve o Analisador de Ritmo com você para acesso rápido e offline.</p>
        
        <ul className="text-left space-y-2 mb-8 text-gray-300">
          <li className="flex items-center">
            <svg className="w-5 h-5 text-purple-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Acesso rápido da sua tela inicial
          </li>
          <li className="flex items-center">
            <svg className="w-5 h-5 text-purple-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Funciona perfeitamente offline
          </li>
        </ul>

        <div className="flex flex-col space-y-3">
          <button
            onClick={onInstall}
            className="w-full px-6 py-3 bg-purple-600 text-white font-bold rounded-lg shadow-lg shadow-purple-600/50 hover:bg-purple-700 transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-400 focus:ring-opacity-50"
          >
            Instalar Agora
          </button>
          <button
            onClick={onDismiss}
            className="w-full px-6 py-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-lg transition-colors duration-300"
          >
            Agora Não
          </button>
        </div>
      </div>
    </div>
  );
};
