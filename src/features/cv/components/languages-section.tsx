import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { languageIds } from '@/features/cv/data';
import { useTranslation } from 'react-i18next';
import { Section } from './section';

export const LanguagesSection = () => {
  const { t } = useTranslation();

  return (
    <Section id="languages" title={t('sections.languages')}>
      <div className="grid gap-4 sm:grid-cols-3">
        {languageIds.map((id) => (
          <Card key={id} size="sm">
            <CardHeader>
              <CardTitle>
                <h3>{t(`languages.items.${id}.name`)}</h3>
              </CardTitle>
              <CardDescription>
                {t(`languages.items.${id}.level`)}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </Section>
  );
};
