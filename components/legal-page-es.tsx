import Link from "next/link";

// Spanish legal pages for Dra. Erika Abril's instance. Deliberately standalone
// (no OpenReply marketing header/footer) because the people who read them are
// her Instagram followers, not OpenReply users. See MEJORAS.md.

export const LEGAL_OWNER = "Dra. Erika Abril";
export const LEGAL_INSTAGRAM = "@draerikaabril";
export const LEGAL_CITY = "Bogotá, Colombia";
export const LEGAL_EMAIL = "abrilerika0@gmail.com";
export const LEGAL_UPDATED_AT = "20 de diciembre de 2026";

interface LegalPageEsProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function LegalPageEs({
  title,
  description,
  children,
}: LegalPageEsProps) {
  return (
    <main lang="es" className="min-h-screen bg-neutral-950 text-neutral-200">
      <article className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
        <p className="text-sm text-neutral-400">
          {LEGAL_OWNER} · {LEGAL_INSTAGRAM}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">{title}</h1>
        <p className="mt-4 text-neutral-300">{description}</p>
        <p className="mt-2 text-sm text-neutral-500">
          Última actualización: {LEGAL_UPDATED_AT}
        </p>

        <MedicalNotice />

        <div className="mt-8 space-y-8 leading-relaxed">{children}</div>

        <nav className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-neutral-800 pt-6 text-sm text-neutral-400">
          <Link href="/privacy" className="hover:text-white">
            Privacidad
          </Link>
          <Link href="/terms" className="hover:text-white">
            Condiciones de uso
          </Link>
          <Link href="/data-deletion" className="hover:text-white">
            Eliminación de datos
          </Link>
          <a href={`mailto:${LEGAL_EMAIL}`} className="hover:text-white">
            {LEGAL_EMAIL}
          </a>
        </nav>
      </article>
    </main>
  );
}

export function MedicalNotice() {
  return (
    <aside className="mt-8 rounded-xl border border-amber-500/60 bg-amber-500/10 p-4 text-amber-100">
      <strong className="block text-amber-50">Aviso importante</strong>
      Los mensajes automáticos <strong>no son una consulta médica</strong>, no
      constituyen un diagnóstico ni un tratamiento y{" "}
      <strong>no sustituyen una valoración profesional</strong>. Ante una
      urgencia, acude al servicio de urgencias más cercano.
    </aside>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-xl font-bold text-white">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}
