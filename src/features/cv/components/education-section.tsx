import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { education } from '@/features/cv/data';
import { useTranslation } from 'react-i18next';
import { Section } from './section';

export const EducationSection = () => {
  const { t } = useTranslation();

  return (
    <Section id="education" title={t('sections.education')}>
      <div className="space-y-4">
        {education.map(({ id, institution }) => {
          const item = t(`education.items.${id}`, {
            returnObjects: true,
          }) as unknown as { degree: string; detail?: string };

          return (
            <Card key={id}>
              <CardHeader>
                <CardTitle className="text-base font-semibold sm:text-lg">
                  <h3>{item.degree}</h3>
                </CardTitle>
                {item.detail && (
                  <CardDescription>{item.detail}</CardDescription>
                )}
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                {institution}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Section>
  );
};
