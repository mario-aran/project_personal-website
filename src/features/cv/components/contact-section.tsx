import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useTranslation } from 'react-i18next';
import { SocialLinks } from './social-links';

export const ContactSection = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="scroll-mt-20 pb-16 sm:pb-20">
      <Separator />
      <div className="pt-16 sm:pt-20">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-semibold tracking-tight sm:text-3xl">
              <h2>{t('contact.title')}</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <SocialLinks />
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
