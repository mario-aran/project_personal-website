import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { defaultLanguage, languages } from '@/lib/i18n';
import { useTranslation } from 'react-i18next';

export const LanguageToggle = () => {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage ?? defaultLanguage;

  return (
    <ToggleGroup
      value={[current]}
      onValueChange={(value) => {
        const lang = value[0];
        if (lang) void i18n.changeLanguage(lang);
      }}
      aria-label={t('nav.changeLanguage')}
      variant="outline"
      size="sm"
      spacing={0}
    >
      {languages.map((lang) => (
        <ToggleGroupItem
          key={lang}
          value={lang}
          aria-label={lang}
          className="px-2 text-xs uppercase"
        >
          {lang}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
};
