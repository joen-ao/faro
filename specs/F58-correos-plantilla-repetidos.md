# F58 · Correos de plantilla y direcciones repetidas

Revisión de las 1.234 empresas por contactar (1 dic. 2026), tras leer los sitios de 11 búsquedas nuevas.

- **Plantillas:** `isPlaceholderEmail` ahora descarta los dominios de ejemplo de los creadores de sitios (`misitio`, `mysite`, `yoursite`, `tusitio`, `yourwebsite`, `tuweb`, `yourcompany`, `tuempresa`). Afectaba a unas 10 empresas: correos perdidos y rebotes que dañan la reputación de mokub.co.
- **Una vez por dirección:** «máximo 1 mensaje por empresa» pasa a ser también por dirección (sin distinguir mayúsculas). Dos empresas que comparten buzón, como sedes de un mismo hotel, reciben un solo correo. Había al menos 11 direcciones reales repetidas.
- **Mismo envío diario:** la selección de candidatos salta una dirección que ya eligió en esa corrida, porque el lote se genera en paralelo antes de que exista algún mensaje.
- **Al entregar:** solo cuenta un mensaje en cola creado antes, para que dos mensajes gemelos en cola no se bloqueen entre sí.
