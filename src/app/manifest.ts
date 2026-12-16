import type { MetadataRoute } from 'next';
import { withBasePath } from '@/lib/assets';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Haris Zakuwan | USM Software Engineering Intern Portfolio',
    short_name: 'Haris Zakuwan',
    start_url: withBasePath('/'),
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      {
        src: withBasePath('/android-chrome-192x192.png'),
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: withBasePath('/android-chrome-512x512.png'),
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
