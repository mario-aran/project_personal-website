import { defaultLanguage } from '@/lib/i18n';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

// Syncs <html lang>, <title> and meta description in index.html with the active language.
export const useSyncDocument = () => {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage ?? defaultLanguage;
    document.title = t('meta.title');
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t('meta.description'));
  }, [t, i18n.resolvedLanguage]);
};
