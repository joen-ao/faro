# F60 · Contactos de pymes en EE. UU. desde Apollo

Decisión del dueño (3 dic. 2026): contactar a dueños y gerentes de pymes de Miami-Dade (contadores, clínicas) con correos revelados en la cuenta de Apollo de Mokub.

- **Fuente nueva `apollo`** (migración `0020_apollo_source`), con etiqueta «Apollo.io (directorio comercial de empresas)» en el pie del correo.
- **Importación:** `scripts/import-apollo.ts <archivo.csv>` con columnas `sector,name,title,company,city,employees,email,linkedin`. Crea una búsqueda por sector con `country: "US"`, y por contacto la empresa (sitio web sacado del dominio del correo, salvo correos gratuitos), la fuente con el nombre y cargo, el correo y un lead `fit` (puntaje 75). Cada contacto va en su propia transacción. Omite correos ya existentes y correos de plantilla. El script solo imprime conteos, nunca los contactos.
- **País por búsqueda:** el país de la búsqueda (`criteria.country`) gana sobre el del workspace. Para EE. UU. aplican CAN-SPAM (solo correo, dirección física del remitente, sin RNE ni ventana horaria) y nada de WhatsApp.
- **Saludo por nombre:** si el lead viene de Apollo, el correo abre con «Hola, <nombre>:» en vez de «Hola, equipo de …:».
- **Envío:** entran al envío diario como cualquier lead `fit`; sin hallazgo de sitio web reciben el correo general de servicios.
- **Límite de Apollo:** el 3 dic. Apollo bloqueó la prospección hasta el 8 dic. por el ritmo automatizado al revelar correos. Los correos se revelan a mano o con el plan pagado (API); nunca con clics automatizados.
