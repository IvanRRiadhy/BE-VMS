// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { Suspense } from 'react';
import { Provider } from 'react-redux';
import ReactDOM from 'react-dom/client';
import { store, persistor } from './store/Store';
import './utils/i18n';
import { SessionProvider } from './customs/contexts/SessionContext';
import { PersistGate } from 'redux-persist/integration/react';
import { AuthProvider } from './customs/contexts/AuthProvider';
import App from './App';
import './App.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Spinner from './views/spinner/Spinner';
import { loadRuntimeConfig } from './config';
import { initializeAxiosBaseURL } from './customs/api/interceptor';

window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();

  const key = 'vms-chunk-reload';
  const lastReload = Number(
    sessionStorage.getItem(key) || 0,
  );

  const now = Date.now();

  // Maksimal satu kali reload dalam 30 detik
  if (now - lastReload < 30000) {
    return;
  }

  sessionStorage.setItem(key, String(now));

  window.location.reload();
});
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 1,
      // retry: 1,
      retry: false,

      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
    mutations: {
      retry: false,
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById('root')!);

loadRuntimeConfig()
  .then(() => {
    initializeAxiosBaseURL();
    root.render(
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <QueryClientProvider client={queryClient}>
            <SessionProvider>
              <AuthProvider>
                <Suspense fallback={null}>
                  <App />
                </Suspense>
              </AuthProvider>
            </SessionProvider>
          </QueryClientProvider>
        </PersistGate>
      </Provider>,
    );
  })
  .catch((err) => {
    root.render(
      <div style={{ padding: 24 }}>
        <h2>Configuration Error</h2>
        <p>config.json not found or invalid.</p>
      </div>,
    );
  });
