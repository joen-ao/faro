# F56 · Envío diario abierto y con avisos

**Prioridad:** P0 · decisión del dueño (1 dic 2026).

## Problema
Del 18 al 30 de noviembre no salió ningún correo: la clave de Anthropic era inválida (401) y el cron contaba cada error como "bloqueado". Además, los filtros dejaban fuera a empresas con correo.

## Cambios
- **IA caída:** el envío automático usa el correo general de plantilla. Queda en el resumen (`aiFallback`, `lastError`), en Configuración → Envío y en un correo al equipo (`OWNER_EMAIL` o `EMAIL_REPLY_TO`). Un error nunca se cuenta como bloqueo de cumplimiento. La vista previa manual sí muestra el error.
- **Sin candidatos:** un aviso por correo la primera vez.
- **Empresas:** el correo general va a toda empresa con un correo real: cualquier tipo, buzón genérico o no, perfil o encontrada, con o sin verificación RUES/REPS. El correo con hallazgo conserva sus filtros, porque afirma algo concreto de un sitio.

## Lo que no cambia
Bajas y supresión, un mensaje por empresa, ventana de envío, cupo diario, remitente identificado, enlace de baja y la consulta del RNE para personas naturales (F55).
