import { Badge } from '@/components/ui/badge';
import { skillIds } from '@/features/cv/data';
import { useTranslation } from 'react-i18next';
import { Section } from './section';

export const SkillsSection = () => {
  const { t } = useTranslation();

  return (
    <Section id="skills" title={t('sections.skills')}>
      <div className="flex flex-wrap gap-2">
        {skillIds.map((id) => (
          <Badge
            key={id}
            variant="secondary"
            className="h-7 px-3 text-sm font-normal"
          >
            {t(`skills.items.${id}`)}
          </Badge>
        ))}
      </div>
    </Section>
  );
};
