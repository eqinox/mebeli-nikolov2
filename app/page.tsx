import { ButtonLink } from '@/components/ui/button-link';
import { APP_CONFIG, ROUTES } from '@/lib/config';

export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-16 text-center">
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
        Проектирайте вашата кухня в 3D
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        {APP_CONFIG.description}. Разположете шкафове, сменете материали и
        изпратете запитване за цена — директно от браузъра, включително на
        телефон.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink size="lg" href={ROUTES.designer}>
          Започни чертеж
        </ButtonLink>
        <ButtonLink size="lg" variant="outline" href={ROUTES.login}>
          Вход
        </ButtonLink>
      </div>
    </div>
  );
}
