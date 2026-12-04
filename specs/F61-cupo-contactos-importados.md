# F61 · Cupo diario para contactos importados

Los 86 contactos de Miami importados con F60 nunca salían en el envío diario: el envío llena primero el cupo con correos con hallazgo (más de mil empresas colombianas) y el correo general, que es el que reciben los contactos de Apollo, solo entra si sobra cupo.

- **Cupo:** el 40 % de `emailsPerDay` (16 de 40) se reserva primero para leads de Apollo que pasen la elegibilidad (con hallazgo o correo general). Lo que no usen lo toman los demás.
- **Resumen:** `imported` cuenta los correos a contactos importados del día.
- **Nombre de la empresa:** el asunto y el cuerpo ya no dejan una coma colgando con formas societarias de EE. UU. (P.A., PLLC, LLC, LLP, Inc., Corp., P.C.).
