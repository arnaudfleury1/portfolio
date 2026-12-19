'use client';

import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';
import { CustomCursor } from '@/components/custom-cursor';
import { ScrollProgress } from '@/components/scroll-progress';
import { SmoothScroll } from '@/components/smooth-scroll';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <SmoothScroll />
      <ScrollProgress />
      <CustomCursor />
      {children}
    </ThemeProvider>
  );
}
