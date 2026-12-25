import '@/lib/i18n';
import { useSyncDocument } from '@/lib/i18n/use-sync-document';
import { ThemeProvider } from 'next-themes';
import { type PropsWithChildren } from 'react';

export const AppProvider = ({ children }: PropsWithChildren) => {
  useSyncDocument();

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
};
