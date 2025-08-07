import '@/css/index.css';
import { ReactNode } from 'react';

import { Viewport } from 'next';

type Props = {
  children: ReactNode;
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export async function generateMetadata() {
  return {
    title: {
      template: '',
      default: '',
    },
  };
}

// Since we have a `not-found.tsx` page on the root, a layout file
// is required, even if it's just passing children through.
function RootLayout({ children }: Props) {
  return <>{children}</>;
}

export default RootLayout;
