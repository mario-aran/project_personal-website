import { Badge } from '@/components/ui/badge';
import { profile } from '@/features/cv/data';
import { MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SocialLinks } from './social-links';

export const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section
      id="profile"
      className="flex min-h-[calc(100svh-4rem)] scroll-mt-20 flex-col justify-center py-16"
    >
      <div className="flex flex-col gap-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-muted-foreground text-sm font-medium">
            {t('hero.role')}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
            {profile.name}
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed">
            {t('hero.summary')}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className="h-6 gap-1.5 px-2.5 text-xs font-normal"
            >
              <MapPin />
              {t('hero.location')}
            </Badge>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <SocialLinks />
          </div>
        </div>
        <img
          src="/profile.png"
          alt={profile.name}
          className="size-48 shrink-0 rounded-full border object-cover shadow-sm sm:size-64"
        />
      </div>
    </section>
  );
};
