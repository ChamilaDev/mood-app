import { defineConfig } from '@vite-pwa/assets-generator/config';

// `npm run icons` renders public/favicon.svg into the PNG icons (all on white).
const white = { fit: 'contain', background: '#ffffff' } as const;

export default defineConfig({
  images: ['public/favicon.svg'],
  preset: {
    transparent: { sizes: [192, 512], padding: 0.05, resizeOptions: white },
    maskable: { sizes: [512], padding: 0.3, resizeOptions: white },
    apple: { sizes: [180], padding: 0.2, resizeOptions: white },
    assetName: (type, size) => {
      if (type === 'apple') return 'apple-touch-icon.png';
      return type === 'maskable' ? `maskable-${size.width}.png` : `pwa-${size.width}.png`;
    }
  }
});
