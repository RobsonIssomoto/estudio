import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 py-24">
      <h1 className="text-[clamp(2.5rem,6vw,4rem)]">Esta página não existe.</h1>
      <p className="text-muted-foreground mt-4 max-w-[50ch]">
        O endereço pode ter mudado ou ter sido digitado errado. Volte para o início para ver os
        serviços e projetos.
      </p>
      <ButtonLink href="/" className="mt-8 self-start">
        Voltar para o início
      </ButtonLink>
    </main>
  );
}
