import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { registerServiceWorker, requestNotificationPermission } from './utils/pwaUtils';

// Register Service Worker
registerServiceWorker().then((registration) => {
  if (registration) {
    console.log('PWA: Service Worker registered successfully');
    
    // Request notification permission
    requestNotificationPermission().then((permission) => {
      console.log('PWA: Notification permission:', permission);
    });
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
