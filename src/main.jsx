import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { PixelArtImagesProvider } from "./providers/PixelArtImages/PixelArtImagesProvider.jsx";
import { ActiveImageProvider } from './providers/ActiveImage/ActiveImageProvider.jsx';

import App from './App.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PixelArtImagesProvider><ActiveImageProvider>
      <App />
    </ActiveImageProvider></PixelArtImagesProvider>
  </StrictMode>,
)
