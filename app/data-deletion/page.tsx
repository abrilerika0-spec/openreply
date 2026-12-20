import type { Metadata } from "next";
import LegalPageEs, {
  LEGAL_EMAIL,
  LEGAL_INSTAGRAM,
  LEGAL_OWNER,
  LegalSection,
} from "@/components/legal-page-es";

export const metadata: Metadata = {
  title: `Eliminación de datos - ${LEGAL_OWNER}`,
  description:
    "Cómo pedir que se borren tus datos de los mensajes automáticos de la Dra. Erika Abril.",
};

export default function DataDeletionPage() {
  return (
    <LegalPageEs
      title="Eliminación de datos"
      description={`Cómo pedir que se borren los datos guardados cuando recibiste mensajes automáticos de ${LEGAL_INSTAGRAM}.`}
    >
      <LegalSection title="Cómo pedir el borrado">
        <ol className="list-decimal space-y-1 pl-6">
          <li>
            Escribe a{" "}
            <a
              className="underline"
              href={`mailto:${LEGAL_EMAIL}?subject=Eliminación%20de%20datos`}
            >
              {LEGAL_EMAIL}
            </a>{" "}
            con el asunto <strong>&quot;Eliminación de datos&quot;</strong>.
          </li>
          <li>Indica tu nombre de usuario de Instagram.</li>
          <li>
            Si hace falta confirmar que la cuenta es tuya, te pediremos que
            envíes un mensaje directo desde esa cuenta.
          </li>
        </ol>
        <p>
          Tu solicitud se atenderá en un máximo de 15 días hábiles y recibirás
          una confirmación cuando los datos se hayan borrado.
        </p>
      </LegalSection>

      <LegalSection title="Qué se borra">
        <p>
          Tu usuario e identificador de Instagram, los comentarios y mensajes
          registrados y los clics asociados a tu cuenta.
        </p>
      </LegalSection>

      <LegalSection title="Lo que gestionas desde Instagram">
        <p>
          Tus comentarios públicos y la conversación que ves en tu bandeja de
          Instagram están en Instagram. Puedes borrarlos tú misma o tú mismo
          desde la aplicación.
        </p>
      </LegalSection>

      <LegalSection title="Borrado automático">
        <p>
          Aunque no lo pidas, los datos se eliminan 12 meses después de tu
          última interacción con la cuenta.
        </p>
      </LegalSection>
    </LegalPageEs>
  );
}
