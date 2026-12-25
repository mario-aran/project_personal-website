import { LanguageToggle } from '@/components/layouts/language-toggle';
import { ModeToggle } from '@/components/layouts/mode-toggle';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { profile, sectionIds } from '@/features/cv/data';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SocialLinks } from './social-links';

export const Header = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-background/80 fixed inset-x-0 top-0 z-50 border-b backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#profile" className="font-semibold tracking-tight">
          {profile.name}
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {sectionIds.map((id) => (
            <Button
              key={id}
              render={<a href={`#${id}`} />}
              nativeButton={false}
              variant="ghost"
              size="sm"
              className="text-muted-foreground"
            >
              {t(`nav.${id}`)}
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <LanguageToggle />
          <ModeToggle />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label={t('nav.openMenu')}
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="lg:hidden"
              showCloseButton={false}
            >
              <SheetClose
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="absolute top-3 right-3"
                    aria-label={t('nav.closeMenu')}
                  />
                }
              >
                <X />
              </SheetClose>
              <SheetHeader>
                <SheetTitle>{profile.name}</SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col gap-1 px-4">
                {sectionIds.map((id) => (
                  <Button
                    key={id}
                    render={
                      <a
                        href={`#${id}`}
                        onClick={() => {
                          setOpen(false);
                        }}
                      />
                    }
                    nativeButton={false}
                    variant="ghost"
                    className="text-muted-foreground w-full justify-start"
                  >
                    {t(`sections.${id}`)}
                  </Button>
                ))}
              </nav>

              <SheetFooter>
                <SocialLinks />
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
