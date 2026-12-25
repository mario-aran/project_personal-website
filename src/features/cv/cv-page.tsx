import { Separator } from '@/components/ui/separator';
import { useTranslation } from 'react-i18next';
import { CertificationsSection } from './components/certifications-section';
import { ContactSection } from './components/contact-section';
import { EducationSection } from './components/education-section';
import { ExperienceSection } from './components/experience-section';
import { Header } from './components/header';
import { HeroSection } from './components/hero-section';
import { LanguagesSection } from './components/languages-section';
import { SkillsSection } from './components/skills-section';
import { profile } from './data';

const year = new Date().getFullYear();

export const CvPage = () => {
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
