import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#080B10] px-6 text-center text-[#F5F3EE]">
          <p className="font-serif text-3xl text-[#D7B56D]">Baba Farid Real Estate</p>
          <p className="mt-3 max-w-md text-sm text-[#F5F3EE]/70">
            Something interrupted rendering in this browser. Please refresh the page or
            contact us directly on +91 94177 86403.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-[#D7B56D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080B10]"
          >
            Reload Website
          </button>
        </div>
      }
    >
      <App />
    </ErrorBoundary>
  </StrictMode>
);
