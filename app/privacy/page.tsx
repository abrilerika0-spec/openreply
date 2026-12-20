import type { Metadata } from "next";
import LegalPageEs, {
  LEGAL_CITY,
  LEGAL_EMAIL,
  LEGAL_INSTAGRAM,
  LEGAL_OWNER,
  LegalSection,
} from "@/components/legal-page-es";

export const metadata: Metadata = {
  title: `Política de privacidad - ${LEGAL_OWNER}`,
  description:
    "Cómo se tratan los datos de quienes reciben mensajes automáticos de la cuenta de Instagram de la Dra. Erika Abril.",
};

export default function PrivacyPage() {
  return (
    <LegalPageEs
      title="Política de privacidad y tratamiento de datos personales"
      description={`Esta política explica qué datos se tratan cuando comentas una palabra clave, escribes por mensaje directo o respondes una historia de ${LEGAL_INSTAGRAM} y recibes un mensaje automático.`}
    >
      <LegalSection title="Responsable del tratamiento">
        <p>
          {LEGAL_OWNER}, con domicilio en {LEGAL_CITY}. Correo de contacto:{" "}
          <a className="underline" href={`mailto:${LEGAL_EMAIL}`}>
            {LEGAL_EMAIL}
          </a>
          .
        </p>
        <p>
          Esta política se aplica conforme a la Ley 1581 de 2012 (protección
          de datos personales o habeas data), el Decreto 1377 de 2013 y demás
          normas colombianas que las complementen.
        </p>
      </LegalSection>

      <LegalSection title="Qué datos se guardan">
        <ul className="list-disc space-y-1 pl-6">
          <li>Tu nombre de usuario y el identificador de tu cuenta de Instagram.</li>
          <li>El texto del comentario, mensaje o respuesta a historia que activó el envío.</li>
          <li>Los mensajes directos intercambiados con la cuenta.</li>
          <li>
            Los clics en los enlaces enviados (fecha y hora) y, cuando se pide,
            si sigues la cuenta.
          </li>
        </ul>
        <p>
          No se piden ni se guardan contraseñas, teléfonos, direcciones ni
          datos de pago.
        </p>
      </LegalSection>

      <LegalSection title="Datos sensibles">
        <p>
          Los comentarios o mensajes pueden revelar intereses relacionados con
          la salud, que la ley considera datos sensibles. No estás obligada ni
          obligado a compartir información de salud, y te recomendamos no
          enviar datos clínicos por comentarios o mensajes directos. Si lo
          haces, solo se usarán para las finalidades de esta política.
        </p>
      </LegalSection>

      <LegalSection title="Para qué se usan">
        <ul className="list-disc space-y-1 pl-6">
          <li>Enviarte el recurso que pediste (guía, enlace o información).</li>
          <li>Responder públicamente a tu comentario.</li>
          <li>Comprobar si sigues la cuenta, cuando el recurso lo requiere.</li>
          <li>
            Hacer seguimiento: enviarte un mensaje posterior relacionado con lo
            que pediste y, como máximo, una invitación a agendar consulta.
          </li>
          <li>Medir de forma agregada qué recursos interesan más.</li>
        </ul>
        <p>
          Tus datos no se venden, no se ceden a terceros para publicidad y no
          se usan para tomar decisiones médicas.
        </p>
      </LegalSection>

      <LegalSection title="Autorización">
        <p>
          Al comentar la palabra clave, escribir por mensaje directo o
          responder una historia, solicitas el recurso y autorizas el
          tratamiento de tus datos para estas finalidades. Puedes revocar esa
          autorización en cualquier momento escribiendo a {LEGAL_EMAIL}.
        </p>
      </LegalSection>

      <LegalSection title="Cuánto tiempo se guardan">
        <p>
          Los datos se conservan durante <strong>12 meses</strong> desde tu
          última interacción con la cuenta. Después se eliminan, salvo que una
          obligación legal exija conservarlos más tiempo.
        </p>
      </LegalSection>

      <LegalSection title="Quién más trata los datos">
        <p>
          Para funcionar, el sistema usa proveedores tecnológicos que tratan
          los datos solo por encargo y para prestar el servicio: Meta
          (Instagram), alojamiento web, base de datos, cola de mensajes y
          servidores en la nube. Algunos de ellos están en Estados Unidos, por
          lo que tus datos pueden almacenarse fuera de Colombia, con medidas de
          seguridad adecuadas.
        </p>
      </LegalSection>

      <LegalSection title="Seguridad">
        <p>
          El acceso al panel está restringido a la titular de la cuenta y las
          credenciales de Instagram se guardan cifradas.
        </p>
      </LegalSection>

      <LegalSection title="Tus derechos">
        <p>Como titular de los datos puedes:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>Conocer, actualizar y rectificar tus datos.</li>
          <li>Pedir prueba de la autorización que diste.</li>
          <li>Saber cómo se han usado tus datos.</li>
          <li>Revocar la autorización y pedir que se borren.</li>
          <li>Acceder gratuitamente a tus datos.</li>
          <li>
            Presentar quejas ante la Superintendencia de Industria y Comercio
            (SIC).
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Cómo ejercerlos">
        <p>
          Escribe a{" "}
          <a className="underline" href={`mailto:${LEGAL_EMAIL}`}>
            {LEGAL_EMAIL}
          </a>{" "}
          indicando tu usuario de Instagram y lo que solicitas. Las consultas
          se responden en un máximo de 10 días hábiles y los reclamos en un
          máximo de 15 días hábiles, según la Ley 1581 de 2012. Para pedir el
          borrado, consulta también la página de{" "}
          <a className="underline" href="/data-deletion">
            eliminación de datos
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Cambios en esta política">
        <p>
          Cualquier cambio se publicará en esta misma página con su nueva
          fecha de actualización.
        </p>
      </LegalSection>
    </LegalPageEs>
  );
}
