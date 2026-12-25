import { Button } from '@/components/ui/button';
import { profile } from '@/features/cv/data';
import { cn } from '@/lib/shadcn/utils';
import { GraduationCap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FaGithub, FaLinkedin, FaXing } from 'react-icons/fa6';

const socials = [
  { id: 'linkedin', href: profile.links.linkedin, Icon: FaLinkedin },
  { id: 'github', href: profile.links.github, Icon: FaGithub },
  { id: 'xing', href: profile.links.xing, Icon: FaXing },
  { id: 'superprof', href: profile.links.superprof, Icon: GraduationCap },
] as const;

export const SocialLinks = ({ className }: { className?: string }) => {
  const { t } = useTranslation();

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {socials.map(({ id, href, Icon }) => (
        <Button
          key={id}
          render={
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={t(`contact.${id}`)}
            />
          }
          nativeButton={false}
          variant="outline"
          size="icon"
        >
          <Icon className="size-4" aria-hidden="true" />
        </Button>
      ))}
    </div>
  );
};
