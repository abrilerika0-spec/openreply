# Cambios respecto al OpenReply original

Este fork (abrilerika0-spec/openreply) tiene estos cambios propios. Si se actualiza
desde el repositorio original (`git fetch upstream && git merge upstream/main`),
hay que comprobar que siguen en pie.

## Páginas legales en español (2026-12-20)

- `components/legal-page-es.tsx` (nuevo): presentación propia de las páginas legales,
  sin la cabecera ni el pie de la web de OpenReply, con el aviso médico visible y los
  datos de la responsable (nombre, ciudad, correo, fecha) en constantes.
- `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/data-deletion/page.tsx`:
  reescritas en español para la Dra. Erika Abril. Incluyen la Ley 1581 de 2012,
  datos sensibles de salud, una conservación de 12 meses y la forma de pedir el borrado.
- Si el original cambia estas páginas, conservar nuestra versión.

## Alerta de caída (2026-12-13)

- No hizo falta cambiar código: `/api/health` ya responde **HTTP 503** cuando el worker
  no está activo, así que un monitor externo puede vigilarlo directamente.
