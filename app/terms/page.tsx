import type { Metadata } from "next";
import LegalPageEs, {
  LEGAL_EMAIL,
  LEGAL_INSTAGRAM,
  LEGAL_OWNER,
  LegalSection,
} from "@/components/legal-page-es";

export const metadata: Metadata = {
  title: `Condiciones de uso - ${LEGAL_OWNER}`,
  description:
    "Condiciones de los mensajes automáticos de la cuenta de Instagram de la Dra. Erika Abril.",
};

export default function TermsPage() {
  return (
    <LegalPageEs
      title="Condiciones de uso"
      description={`Estas condiciones se aplican a los mensajes automáticos que envía ${LEGAL_INSTAGRAM} cuando pides un recurso comentando una palabra clave, escribiendo por mensaje directo o respondiendo una historia.`}
    >
      <LegalSection title="Qué es este servicio">
        <p>
          Es un sistema de mensajes automáticos que te envía por mensaje
          directo el recurso que pediste: una guía, un enlace o información
          general sobre salud, nutrición y bienestar.
        </p>
      </LegalSection>

      <LegalSection title="No es una consulta médica">
        <p>
          El contenido es informativo y educativo, de carácter general. Recibir
          estos mensajes no crea una relación médico-paciente. Para recibir
          indicaciones adaptadas a tu caso necesitas una valoración
          profesional.
        </p>
      </LegalSection>

      <LegalSection title="Cómo funciona">
        <ul className="list-disc space-y-1 pl-6">
          <li>Cada solicitud recibe un mensaje automático.</li>
          <li>
            Algunos recursos pueden pedirte que sigas la cuenta antes de
            enviarte el enlace.
          </li>
          <li>
            Puedes recibir un mensaje de seguimiento relacionado con lo que
            pediste.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Disponibilidad">
        <p>
          El servicio depende de Instagram y de otros proveedores tecnológicos.
          Los mensajes pueden retrasarse o no llegar por límites o fallos de
          esas plataformas. No se garantiza un funcionamiento ininterrumpido.
        </p>
      </LegalSection>

      <LegalSection title="Enlaces y recursos">
        <p>
          Los recursos enviados son para tu uso personal. No está permitido
          venderlos ni distribuirlos como propios. Los enlaces a sitios de
          terceros se rigen por las condiciones de esos sitios.
        </p>
      </LegalSection>

      <LegalSection title="Dejar de recibir mensajes">
        <p>
          Si no quieres recibir más mensajes, respóndelo por mensaje directo o
          escribe a {LEGAL_EMAIL}. También puedes pedir que se borren tus
          datos desde la página de{" "}
          <a className="underline" href="/data-deletion">
            eliminación de datos
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Datos personales">
        <p>
          El tratamiento de tus datos se explica en la{" "}
          <a className="underline" href="/privacy">
            política de privacidad
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Ley aplicable">
        <p>
          Estas condiciones se rigen por las leyes de la República de Colombia.
        </p>
      </LegalSection>
    </LegalPageEs>
  );
}
