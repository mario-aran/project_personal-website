import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { certifications } from '@/features/cv/data';
import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { Section } from './section';

export const CertificationsSection = () => {
  const { t } = useTranslation();

  return (
    <Section id="certifications" title={t('sections.certifications')}>
      <Card>
        <CardContent>
          {certifications.map(({ id, name, issuer }, index) => (
            <Fragment key={id}>
              {index > 0 && <Separator className="my-3" />}
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span>{name}</span>
                <Badge variant="secondary">{issuer}</Badge>
              </div>
            </Fragment>
          ))}
        </CardContent>
      </Card>
    </Section>
  );
};
