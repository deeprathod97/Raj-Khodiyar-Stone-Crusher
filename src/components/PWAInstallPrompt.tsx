import React from 'react';
import { Download, X, Smartphone, Monitor } from 'lucide-react';
import { usePWA } from '../hooks/usePWA';

const PWAInstallPrompt: React.FC = () => {
  const { showInstallPrompt, installApp, dismissInstallPrompt, isInstallable } = usePWA();

  if (!showInstallPrompt || !isInstallable) {
    return null;
  }

  const handleInstall = async () => {
    try {
      await installApp();
    } catch (error) {
      console.error('Failed to install app:', error);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-50 animate-slide-up">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Smartphone className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">એપ્લિકેશન ઇન્સ્ટોલ કરો</h3>
            <p className="text-sm text-gray-600">Install App</p>
          </div>
        </div>
        <button
          onClick={dismissInstallPrompt}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <p className="text-sm text-gray-600 mb-4">
        આ એપ્લિકેશનને તમારા ફોન પર ઇન્સ્ટોલ કરો અને ઓફલાઇન પણ ઉપયોગ કરો.
      </p>

      <div className="flex items-center space-x-2 mb-4 text-xs text-gray-500">
        <Monitor className="h-4 w-4" />
        <span>ઓફલાઇન કામ કરે છે</span>
        <span>•</span>
        <span>ઝડપી લોડિંગ</span>
        <span>•</span>
        <span>હોમ સ્ક્રીન પર</span>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={handleInstall}
          className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Download className="h-4 w-4" />
          <span>ઇન્સ્ટોલ કરો</span>
        </button>
        <button
          onClick={dismissInstallPrompt}
          className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          પછીથી
        </button>
      </div>
    </div>
  );
};

export default PWAInstallPrompt;