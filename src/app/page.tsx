import { AppShell, EmptyState, PageHeader } from "@lanzark/nimbus-ui";
import { SparklesIcon } from "lucide-react";

export default function Home() {
  return (
    <AppShell appName="Nueva app">
      <PageHeader
        eyebrow="Inicio"
        title="Tu app está lista para construir"
        description="Cuéntale a tu asistente de IA qué necesitas."
      />
      <EmptyState
        icon={SparklesIcon}
        title="Aún no hay nada aquí"
        description="Esta página es src/app/page.tsx: tu asistente la reemplaza por la primera pantalla de la app."
      />
    </AppShell>
  );
}
