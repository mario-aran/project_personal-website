import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { experience } from '@/features/cv/data';
import { useTranslation } from 'react-i18next';
import { Section } from './section';

export const ExperienceSection = () => {
  const { t } = useTranslation();

  return (
    <Section id="experience" title={t('sections.experience')}>
      <div className="space-y-4">
        {experience.map(({ id, start, end, company }) => {
          const bullets = t(`experience.roles.${id}.bullets`, {
            returnObjects: true,
          });

          return (
            <Card key={id}>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                  <CardTitle className="text-base font-semibold sm:text-lg">
                    <h3>{t(`experience.roles.${id}.title`)}</h3>
                  </CardTitle>
                  <Badge
                    variant="outline"
                    className="h-6 px-2.5 text-xs font-normal tabular-nums"
                  >
                    {start} - {end ?? t('experience.present')}
                  </Badge>
                </div>
                <CardDescription>{company}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-muted-foreground list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                  {bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Section>
  );
};
