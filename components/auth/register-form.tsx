'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/auth-provider';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ApiError, apiFetch } from '@/lib/api';
import { API_CONFIG, ROUTES } from '@/lib/config';

export function RegisterForm() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await register(email, password, name || undefined);
      router.push(ROUTES.home);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Възникна неочаквана грешка',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleOAuth(provider: 'google' | 'facebook') {
    setError('');
    try {
      const data = await apiFetch<{ message: string }>(
        API_CONFIG.endpoints.auth[provider],
      );
      setError(data.message);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'OAuth не е активиран още',
      );
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Регистрация</CardTitle>
        <CardDescription>
          Създайте акаунт, за да запазвате чертежите си в секция „Мои кухни“.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Име</Label>
            <Input
              id="name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Имейл</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Парола</Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Регистрация...' : 'Регистрация с имейл'}
          </Button>
        </form>

        <div className="relative">
          <Separator />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">
            или
          </span>
        </div>

        <div className="grid gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOAuth('google')}
          >
            Регистрация с Google
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOAuth('facebook')}
          >
            Регистрация с Facebook
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Вече имате акаунт?{' '}
          <Link href={ROUTES.login} className="text-primary underline-offset-4 hover:underline">
            Вход
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
