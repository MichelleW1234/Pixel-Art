import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { PixelArtImagesProvider } from "./providers/PixelArtImages/PixelArtImagesProvider.jsx";
import { GifsProvider } from './providers/Gifs/GifsProvider.jsx';

import App from './App.jsx';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PixelArtImagesProvider><GifsProvider>
      <App />
    </GifsProvider></PixelArtImagesProvider>
  </StrictMode>,
)
