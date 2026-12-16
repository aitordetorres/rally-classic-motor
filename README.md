# I Rally & Concentración Histórica Classic Motor

Web del evento académico con inicio, catálogo de vehículos, fichas técnicas, programa, inscripción y guía de estilo.

## Enlaces de entrega

- Repositorio público: <https://github.com/aitordetorres/rally-classic-motor>.
- Aplicación en producción: <https://eclectic-kelpie-88f2ab.netlify.app/>.

## Ejecutar en local

1. Instala Node.js 24 LTS y abre una terminal en esta carpeta.
2. Ejecuta `npm ci`.
3. Ejecuta `npm start` y abre <http://localhost:4200>.
4. Para generar la versión de producción, ejecuta `npm run build`.

## Estructura

- `src/main.ts` inicia la aplicación y registra el router y el cliente HTTP.
- `src/app/routes.ts` relaciona las URL con sus componentes standalone.
- `public/vehiculos.json` contiene los datos de ejemplo. `catalogo.ts` usa `signal` para guardar los filtros y `computed` para recalcular los resultados.
- `src/_variables.scss` guarda la paleta, las fuentes y los espacios. `src/_components.scss` contiene estilos compartidos y `src/styles.scss` organiza la maquetación y los puntos de ruptura.
- La inscripción valida los datos y muestra una confirmación local. El programa y las inscripciones son de demostración.

## Fuentes y declaración de uso de IA

- Se consultó la documentación de Angular para [compatibilidad de versiones](https://angular.dev/reference/versions), [enrutado](https://v21.angular.dev/api/router/provideRouter) y [Signals](https://v21.angular.dev/guide/signals). Para la cuadrícula se tomó como referencia el material de clase de CSS Grid.
- ChatGPT/Codex generó la primera versión del código Angular, las plantillas, los estilos, los datos de demostración, los planos esquemáticos y los comentarios de apoyo para el repaso. También preparó el historial de Git y realizó las comprobaciones de compilación y navegación local.
- Fotografía de portada: [Mini Cooper S 1966, DeFacto](https://commons.wikimedia.org/wiki/File:Mini_Cooper_S_1966.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Archivo reducido de tamaño y encuadrado mediante CSS.

«El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».


Las páginas de inicio, catálogo y ficha leen las imágenes de `vehiculos.json`. Las fotos se guardan en `public`. Las miniaturas se encuadran con CSS y las fichas muestran el crédito y la licencia.

- [Porsche 911 SC, Bidgee](https://commons.wikimedia.org/wiki/File:1978%E2%80%931983_Porsche_911SC_1.jpg) · [CC BY-SA 2.5 Australia](https://creativecommons.org/licenses/by-sa/2.5/au/). Archivo reducido de tamaño.
- [SEAT 124 Sport 1800, Spanish Coches](https://commons.wikimedia.org/wiki/File:1975_Seat_124_Sport_Coup%C3%A9_1800_(4642216635).jpg) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Archivo reducido de tamaño.
- [Alpine A110 1600 S, Ltosnar](https://commons.wikimedia.org/wiki/File:Renault_Alpine_A110_1600S_01.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Archivo reducido de tamaño.

Ficha del Alpine basada en el [historial deportivo del fabricante](https://www.alpine-cars.co.uk/motorsport.html) y su [dossier técnico](https://presse.alpinecars.de/alpine-zuruck-im-motorsport-kultmarke-setzt-traditionsreiche-rennhistorie-fort/?lang=deu).
