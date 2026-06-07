'use client';

import Link from 'next/link';
import { useAuth } from '@/components/providers/auth-provider';
import { Button } from '@/components/ui/button';
import { ButtonLink } from '@/components/ui/button-link';
import { APP_CONFIG, ROUTES } from '@/lib/config';

export function Header() {
  const { user, isLoading, logout } = useAuth();

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href={ROUTES.home} className="text-lg font-semibold tracking-tight">
          {APP_CONFIG.name}
        </Link>

        <nav className="flex items-center gap-2">
          {!isLoading && user ? (
            <>
              <ButtonLink variant="ghost" href={ROUTES.myKitchens}>
                Мои кухни
              </ButtonLink>
              {user.role === 'ADMIN' && (
                <ButtonLink variant="ghost" href={ROUTES.admin}>
                  Админ панел
                </ButtonLink>
              )}
              <Button variant="outline" onClick={logout}>
                Изход
              </Button>
            </>
          ) : (
            <ButtonLink href={ROUTES.login}>Вход</ButtonLink>
          )}
        </nav>
      </div>
    </header>
  );
}
