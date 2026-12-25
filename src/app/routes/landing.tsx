import { Separator } from '@/components/ui/separator';
import { CertificationsSection } from '@/features/cv/components/certifications-section';
import { ContactSection } from '@/features/cv/components/contact-section';
import { EducationSection } from '@/features/cv/components/education-section';
import { ExperienceSection } from '@/features/cv/components/experience-section';
import { Header } from '@/features/cv/components/header';
import { HeroSection } from '@/features/cv/components/hero-section';
import { LanguagesSection } from '@/features/cv/components/languages-section';
import { SkillsSection } from '@/features/cv/components/skills-section';
import { profile } from '@/features/cv/data/cv';
import { useTranslation } from 'react-i18next';

const year = new Date().getFullYear();

export const LandingRoute = () => {
  const { t } = useTranslation();

  return (
    <>
      <a
        href="#main"
        className="bg-background sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-md focus:border focus:px-3 focus:py-2 focus:text-sm"
      >
        {t('nav.skipToContent')}
      </a>
      <Header />
      <main
        id="main"
        className="mx-auto max-w-5xl scroll-mt-20 px-4 pt-16 sm:px-6"
      >
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <LanguagesSection />
        <ContactSection />
      </main>
      <footer className="py-8">
        <Separator className="mb-8" />
        <div className="text-muted-foreground mx-auto max-w-5xl px-4 text-sm sm:px-6">
          © {year} {profile.name}
        </div>
      </footer>
    </>
  );
};
