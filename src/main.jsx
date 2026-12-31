import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { PixelArtImagesProvider } from "./providers/PixelArtImages/PixelArtImagesProvider.jsx";
import { TrashProvider } from './providers/Trash/TrashProvider.jsx';

import App from './App.jsx';




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PixelArtImagesProvider>
      <TrashProvider>
        <App />
      </TrashProvider>
    </PixelArtImagesProvider>
  </StrictMode>,
)
