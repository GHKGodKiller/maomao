### Maquetación con HTML5

HTML5 introdujo etiquetas semánticas que comunican el PROPÓSITO del contenido, no solo su apariencia. Esto es fundamental para:

* **SEO:** Los motores de búsqueda entienden la jerarquía del contenido.  
* **Accesibilidad:** Los lectores de pantalla navegan por landmarks semánticos.  
* **Mantenimiento:** Otro desarrollador entiende la estructura sin leer el CSS.

#### Etiquetas semánticas principales:

\<header\>     \<\!-- Encabezado de la página o sección \--\>

\<nav\>        \<\!-- Navegación principal \--\>

\<main\>       \<\!-- Contenido principal (solo uno por página) \--\>

\<section\>    \<\!-- Agrupación temática de contenido \--\>

\<article\>    \<\!-- Contenido independiente y autocontenido \--\>

\<aside\>      \<\!-- Contenido complementario \--\>

\<footer\>     \<\!-- Pie de página o sección \--\>

\<figure\>     \<\!-- Contenido visual con caption \--\>

\<figcaption\> \<\!-- Descripción de un figure \--\>

#### Estructura típica de un landing page:

\<\!DOCTYPE html\>

\<html lang="es"\>

\<head\>

  \<meta charset="UTF-8"\>

  \<meta name="viewport" content="width=device-width, initial-scale=1.0"\>

  \<meta name="description" content="Descripción del proyecto para SEO"\>

  \<title\>Mi Proyecto \- Landing Page\</title\>

\</head\>

\<body\>

  \<header\>

    \<nav aria-label="Navegación principal"\>

      \<a href="\#hero"\>Inicio\</a\>

      \<a href="\#features"\>Características\</a\>

      \<a href="\#about"\>Acerca de\</a\>

      \<a href="\#contact"\>Contacto\</a\>

    \</nav\>

  \</header\>

  \<main\>

    \<section id="hero" aria-labelledby="hero-title"\>

      \<h1 id="hero-title"\>Nombre del Proyecto\</h1\>

      \<p\>Descripción breve y convincente del proyecto.\</p\>

      \<a href="\#contact"\>Contáctame\</a\>

    \</section\>

    \<section id="features" aria-labelledby="features-title"\>

      \<h2 id="features-title"\>Características\</h2\>

      \<\!-- Tarjetas de features \--\>

    \</section\>

    \<section id="about" aria-labelledby="about-title"\>

      \<h2 id="about-title"\>Acerca del Proyecto\</h2\>

      \<\!-- Contenido descriptivo \--\>

    \</section\>

    \<section id="contact" aria-labelledby="contact-title"\>

      \<h2 id="contact-title"\>Contacto\</h2\>

      \<form id="contact-form" action="\#" method="POST"\>

        \<label for="name"\>Nombre\</label\>

        \<input type="text" id="name" name="name" required\>

        \<label for="email"\>Correo electrónico\</label\>

        \<input type="email" id="email" name="email" required\>

        \<label for="message"\>Mensaje\</label\>

        \<textarea id="message" name="message" required\>\</textarea\>

        \<button type="submit"\>Enviar\</button\>

      \</form\>

    \</section\>

  \</main\>

  \<footer\>

    \<p\>\&copy; 2026 Mi Proyecto. Todos los derechos reservados.\</p\>

  \</footer\>

\</body\>

\</html\>

### Estructuración de Websites (Tema 4.3)

Un landing page bien estructurado sigue un patrón de lectura natural (de arriba a abajo, en F o Z). Las secciones típicas son:

1. **Hero:** Lo primero que ve el usuario. Título, subtítulo, CTA (Call to Action).  
2. **Features/Beneficios:** Qué ofrece el proyecto. Usualmente en tarjetas o grilla.  
3. **About/Acerca de:** Contexto, historia, equipo o motivación del proyecto.  
4. **Testimonios/Portafolio:** Prueba social o ejemplos de trabajo.  
5. **Contacto:** Formulario o datos de contacto.  
6. **Footer:** Links legales, redes sociales, copyright.

**Regla de oro:** Cada sección debe responder UNA pregunta del usuario. Si responde dos, divídela.

### Usabilidad y Accesibilidad (Tema 4.6)

La accesibilidad no es un "extra". Es un requisito. Según la OMS, más del 15% de la población mundial tiene alguna discapacidad. Ignorar la accesibilidad es ignorar a 1 de cada 7 usuarios potenciales.

#### Principios WCAG (Web Content Accessibility Guidelines):

| Principio | Significado | Ejemplo práctico |
| ----- | ----- | ----- |
| **Perceptible** | El contenido debe poder ser percibido | Texto alternativo en imágenes (alt) |
| **Operable** | La interfaz debe poder ser operada | Navegación completa por teclado (Tab) |
| **Comprensible** | El contenido debe ser entendible | Etiquetas claras en formularios (\<label\>) |
| **Robusto** | Debe funcionar en distintas tecnologías | HTML válido, atributos ARIA correctos |

#### Checklist de accesibilidad para esta sesión:

* Solo un \<h1\> por página.  
* Jerarquía de encabezados sin saltos (h1 \> h2 \> h3, nunca h1 \> h3).  
* Todos los \<img\> tienen atributo alt descriptivo.  
* Todos los campos de formulario tienen \<label\> asociado con for.  
* El atributo lang está definido en \<html\>.  
* Los links de navegación son accesibles por teclado.  
* Los landmarks semánticos (\<nav\>, \<main\>, \<footer\>) tienen aria-label cuando hay más de uno del mismo tipo.

---

## Ejercicios Prácticos

### Ejercicio 1: Definir el Product Backlog

Escribe al menos **5 User Stories** para tu landing page personal. Cada una debe seguir el formato:

US-\[número\]: Como \[tipo de usuario\], quiero \[funcionalidad\] para \[beneficio\].

Criterios de Aceptación:

\- CA-1: \[condición medible\]

\- CA-2: \[condición medible\]

**Ejemplo completo:**

US-01: Como visitante, quiero ver un encabezado atractivo (hero)

con el nombre del proyecto y una descripción breve,

para entender de qué se trata en los primeros 5 segundos.

Criterios de Aceptación:

\- CA-1: Existe una sección con id="hero" que contiene un \<h1\> y un \<p\>.

\- CA-2: El \<h1\> contiene el nombre del proyecto (no "Lorem ipsum").

\- CA-3: Existe un enlace CTA que dirige a la sección de contacto.

| ID | Tema sugerido |
| ----- | ----- |
| US-01 | Hero section con CTA |
| US-02 | Navegación con enlaces ancla |
| US-03 | Sección de características/beneficios |
| US-04 | Sección "Acerca de" |
| US-05 | Formulario de contacto |
| US-06 | Footer con links y copyright |

### Ejercicio 2: Definir el Sprint Backlog y Tareas

Prioriza tus User Stories y descompónlas en tareas técnicas. Cada tarea debe ser completable en máximo 30 minutos.

US-01: Hero section

  Tarea 1.1: Crear estructura HTML del hero (h1, p, a)

  Tarea 1.2: Agregar atributos de accesibilidad (aria-labelledby)

  Tarea 1.3: Validar con W3C Validator

US-02: Navegación

  Tarea 2.1: Crear \<nav\> con lista de enlaces ancla

  Tarea 2.2: Verificar navegación por teclado (Tab \+ Enter)

### Ejercicio 3: Maquetar el HTML

Crea el archivo index.html e implementa TODA la estructura semántica basándote exclusivamente en tus User Stories y Criterios de Aceptación.

**Restricciones:**

* USA contenido real de tu proyecto (no "Lorem ipsum").  
* VALIDA cada sección contra sus Criterios de Aceptación antes de pasar a la siguiente.

---

## Retos

### Reto 1: Validación perfecta

Pasa tu archivo index.html por el [W3C Markup Validation Service](https://validator.w3.org/#validate_by_input)

[Enlaces a un sitio externo.](https://validator.w3.org/#validate_by_input)

. Debes obtener **0 errores y 0 warnings**.

### Reto 2: Auditoría de accesibilidad

Abre tu página en Chrome, ejecuta Lighthouse (DevTools \> Lighthouse \> Accessibility) o instala la extensión [axe DevTools](https://www.deque.com/axe/devtools/)

[Enlaces a un sitio externo.](https://www.deque.com/axe/devtools/)

. Tu score de accesibilidad debe ser de **al menos 90 puntos**.

Si no llegas a 90, Lighthouse te dirá exactamente qué arreglar. Corrige cada issue y vuelve a auditar hasta cumplir el criterio.

### Reto 3: Prueba con lector de pantalla

Activa el Narrador de Windows (Win \+ Ctrl \+ Enter) o VoiceOver en Mac (Cmd \+ F5). Navega tu página SOLO con el teclado y el lector de pantalla. Responde:

* ¿Se leen correctamente los encabezados en orden?  
* ¿Se identifican las secciones por sus landmarks?  
* ¿Los campos del formulario anuncian su etiqueta?

Documenta tus hallazgos en un archivo accesibilidad-notas.md junto a tu index.html.

### Estilos CSS (Tema 4.2)

#### El Box Model

Todo elemento HTML es una caja. Entender el box model es **FUNDAMENTAL** para controlar el layout.

\+---------------------------+

\|         margin            \|

\|  \+---------------------+  \|

\|  \|      border         \|  \|

\|  \|  \+---------------+  \|  \|

\|  \|  \|    padding    \|  \|  \|

\|  \|  \|  \+---------+  \|  \|  \|

\|  \|  \|  \| content \|  \|  \|  \|

\|  \|  \|  \+---------+  \|  \|  \|

\|  \|  \+---------------+  \|  \|

\|  \+---------------------+  \|

\+---------------------------+

**Consejo crítico:** Siempre usa box-sizing: border-box. Esto hace que width y height incluyan padding y border, evitando cálculos manuales y desbordamientos inesperados.

\*, \*::before, \*::after {

  box-sizing: border-box;

}

#### CSS Reset

Los navegadores aplican estilos por defecto que varían entre sí. Un reset o normalize elimina esas inconsistencias. Para esta práctica usaremos un reset mínimo:

\*, \*::before, \*::after {

  box-sizing: border-box;

  margin: 0;

  padding: 0;

}

html {

  scroll-behavior: smooth;

}

body {

  font-family: 'Inter', system-ui, \-apple-system, sans-serif;

  line-height: 1.6;

  color: var(--color-text);

  background-color: var(--color-bg);

}

img {

  max-width: 100%;

  height: auto;

  display: block;

}

#### Variables CSS (Custom Properties)

Las variables CSS permiten definir valores reutilizables y cambiarlos dinámicamente (por ejemplo, para un dark mode).

:root {

  /\* Colores \*/

  \--color-primary: \#6366f1;

  \--color-primary-hover: \#4f46e5;

  \--color-bg: \#ffffff;

  \--color-bg-alt: \#f8fafc;

  \--color-text: \#1e293b;

  \--color-text-muted: \#64748b;

  \--color-border: \#e2e8f0;

  /\* Tipografía \*/

  \--font-family: 'Inter', system-ui, sans-serif;

  \--font-size-base: 1rem;

  \--font-size-lg: 1.25rem;

  \--font-size-xl: 1.5rem;

  \--font-size-2xl: 2rem;

  \--font-size-3xl: 3rem;

  /\* Espaciado \*/

  \--space-xs: 0.5rem;

  \--space-sm: 1rem;

  \--space-md: 1.5rem;

  \--space-lg: 2rem;

  \--space-xl: 4rem;

  \--space-2xl: 6rem;

  /\* Bordes y sombras \*/

  \--radius: 0.5rem;

  \--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);

  \--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1);

}

#### Selectores CSS

| Selector | Ejemplo | Qué selecciona |
| ----- | ----- | ----- |
| Elemento | nav | Todos los \<nav\> |
| Clase | .card | Elementos con class="card" |
| ID | \#hero | El elemento con id="hero" |
| Descendiente | nav a | Links dentro de \<nav\> |
| Hijo directo | nav \> ul | \<ul\> hijos directos de \<nav\> |
| Pseudo-clase | a:hover | Links al pasar el mouse |
| Pseudo-clase | a:focus-visible | Links enfocados por teclado |
| Pseudo-elemento | section::before | Contenido antes de la sección |

**Especificidad** (de menor a mayor): elemento \< clase \< ID \< inline style \< \!important. Evita \!important como regla general.

### Flexbox vs Grid

Ambos son sistemas de layout modernos. La diferencia clave:

* **Flexbox:** Layout en UNA dimensión (fila O columna). Ideal para barras de navegación, alinear elementos en una fila, centrar contenido.  
* **Grid:** Layout en DOS dimensiones (filas Y columnas). Ideal para layouts de página completos, grillas de tarjetas, dashboards.

**Flexbox en acción (navegación):**

.navbar {

  display: flex;

  justify-content: space-between; /\* Logo a la izquierda, links a la derecha \*/

  align-items: center;            /\* Centrado vertical \*/

  padding: var(--space-sm) var(--space-lg);

}

.nav-links {

  display: flex;

  list-style: none;

  gap: var(--space-md);

}

**Grid en acción (tarjetas de features):**

.features-grid {

  display: grid;

  grid-template-columns: 1fr;  /\* Mobile: 1 columna \*/

  gap: var(--space-md);

  padding: var(--space-xl) var(--space-lg);

}

@media (min-width: 768px) {

  .features-grid {

    grid-template-columns: repeat(2, 1fr);  /\* Tablet: 2 columnas \*/

  }

}

@media (min-width: 1024px) {

  .features-grid {

    grid-template-columns: repeat(3, 1fr);  /\* Desktop: 3 columnas \*/

  }

}

### Páginas Responsivas: Mobile-First (Tema 4.5)

**Mobile-First** significa escribir los estilos base para la pantalla más chica y usar min-width en media queries para agregar complejidad en pantallas más grandes.

**¿Por qué Mobile-First y no Desktop-First?**

1. Más del 60% del tráfico web global es móvil.  
2. Fuerza a priorizar el contenido esencial.  
3. Es más fácil agregar complejidad que quitarla.  
4. Mejor rendimiento en dispositivos con menos recursos.

**Breakpoints comunes:**

| Breakpoint | Dispositivo |
| ----- | ----- |
| \< 640px | Móviles (estilos base, sin media query) |
| \>= 640px | Móviles grandes / paisaje |
| \>= 768px | Tablets |
| \>= 1024px | Laptops |
| \>= 1280px | Escritorios |

**Ejemplo completo de un hero responsivo:**

/\* Base: Mobile \*/

.hero {

  text-align: center;

  padding: var(--space-xl) var(--space-sm);

}

.hero h1 {

  font-size: var(--font-size-2xl);

  line-height: 1.2;

}

.hero p {

  font-size: var(--font-size-base);

  color: var(--color-text-muted);

  margin-top: var(--space-sm);

}

/\* Tablet \*/

@media (min-width: 768px) {

  .hero {

    padding: var(--space-2xl) var(--space-lg);

  }

  .hero h1 {

    font-size: var(--font-size-3xl);

  }

  .hero p {

    font-size: var(--font-size-lg);

    max-width: 600px;

    margin-inline: auto;

  }

}

### Tipografía Web

La tipografía es el 90% del diseño web. Usar la fuente del sistema está bien para prototipos, pero para un landing page profesional necesitas tipografía intencional.

**Cargar una fuente de Google Fonts:**

\<\!-- En el \<head\> de tu HTML \--\>

\<link rel="preconnect" href="https\://fonts.googleapis.com"\>

\<link rel="preconnect" href="https\://fonts.gstatic.com" crossorigin\>

\<link href="https\://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700\&display=swap" rel="stylesheet"\>

**Escala tipográfica modular:** Usa una proporción consistente entre tamaños de fuente. La escala de 1.25 (Major Third) es un buen punto de partida:

| Elemento | Tamaño | Uso |
| ----- | ----- | ----- |
| body | 1rem (16px) | Texto base |
| h3 | 1.25rem | Subtítulos de tarjetas |
| h2 | 1.563rem | Títulos de sección |
| h1 | 2.441rem \- 3rem | Título principal (hero) |

---

## Ejercicios

### Ejercicio 1: Sistema de diseño base

1. Crea el archivo styles.css y enlázalo a tu index.html.  
2. Define tus variables CSS en :root (colores, tipografía, espaciado, bordes).  
3. Aplica el CSS reset.  
4. Carga una fuente de Google Fonts y aplícala al body.  
5. Estiliza los elementos base: links, botones, encabezados.

**Criterio de verificación:** Tu página debe verse limpia y legible en mobile (320px) solo con estos estilos base. No debe haber texto cortado, desbordamientos horizontales ni fuentes por defecto del navegador.

### Ejercicio 2: Layout con Flexbox y Grid

1. Usa **Flexbox** para la barra de navegación (logo a la izquierda, links a la derecha en desktop; stack vertical en mobile).  
2. Usa **CSS Grid** para la sección de features/tarjetas (1 columna en mobile, 2 en tablet, 3 en desktop).  
3. Usa **Flexbox** para centrar el contenido del hero vertical y horizontalmente.

**Criterio de verificación:** Redimensiona el navegador desde 320px hasta 1280px. El layout debe adaptarse sin scroll horizontal en ningún punto.

### Ejercicio 3: Estilos de componentes

Estiliza cada sección de tu landing page siguiendo tus Criterios de Aceptación de la Sesión 1:

1. **Hero:** Fondo con gradiente o imagen, texto centrado, botón CTA con hover effect.  
2. **Features:** Tarjetas con sombra, ícono o imagen, título y descripción.  
3. **About:** Layout de dos columnas (imagen \+ texto) en desktop, stack en mobile.  
4. **Contacto:** Formulario estilizado con estados de focus visibles.  
5. **Footer:** Fondo oscuro, links en fila con Flexbox.

**Ejemplo de botón CTA con transición:**

.cta-button {

  display: inline-block;

  padding: var(--space-sm) var(--space-lg);

  background-color: var(--color-primary);

  color: \#ffffff;

  text-decoration: none;

  border-radius: var(--radius);

  font-weight: 600;

  transition: background-color 0.2s ease, transform 0.2s ease;

}

.cta-button:hover {

  background-color: var(--color-primary-hover);

  transform: translateY(-2px);

}

.cta-button:focus-visible {

  outline: 3px solid var(--color-primary);

  outline-offset: 3px;

}

**Ejemplo de tarjeta (card):**

.card {

  background-color: var(--color-bg);

  border: 1px solid var(--color-border);

  border-radius: var(--radius);

  padding: var(--space-md);

  box-shadow: var(--shadow-sm);

  transition: box-shadow 0.2s ease, transform 0.2s ease;

}

.card:hover {

  box-shadow: var(--shadow-md);

  transform: translateY(-4px);

}

---

## Retos

### Reto 1: Dark Mode automático

Implementa un modo oscuro usando la media query prefers-color-scheme y variables CSS. El sitio debe reaccionar automáticamente a la preferencia del sistema operativo.

@media (prefers-color-scheme: dark) {

  :root {

    \--color-bg: \#0f172a;

    \--color-bg-alt: \#1e293b;

    \--color-text: \#f1f5f9;

    \--color-text-muted: \#94a3b8;

    \--color-border: \#334155;

    \--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.3);

    \--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.4);

  }

}

**Criterio de verificación:** Cambia el tema de tu SO a modo oscuro. Tu página debe cambiar su paleta de colores sin romper la legibilidad ni el contraste. Verifica con Lighthouse que el contraste sigue siendo suficiente (ratio mínimo 4.5:1 para texto normal).

### Reto 2: Animaciones con CSS

Agrega animaciones sutiles a tu landing page:

1. **Fade-in al cargar:** El hero aparece con una animación de opacidad.  
2. **Hover en tarjetas:** Las tarjetas se elevan sutilmente al pasar el mouse.  
3. **Transición en enlaces:** Los links cambian de color con una transición suave.

@keyframes fade-in {

  from {

    opacity: 0;

    transform: translateY(20px);

  }

  to {

    opacity: 1;

    transform: translateY(0);

  }

}

.hero {

  animation: fade-in 0.8s ease-out;

}

**Importante para accesibilidad:** Respeta la preferencia del usuario de movimiento reducido:

@media (prefers-reduced-motion: reduce) {

  \*, \*::before, \*::after {

    animation-duration: 0.01ms \!important;

    transition-duration: 0.01ms \!important;

  }

}

### Reto 3: Sección con gradiente de fondo

Crea una sección (hero o CTA final) con un gradiente de fondo atractivo. Usa la herramienta [CSS Gradient Generator](https://cssgradient.io/)

[Links to an external site.](https://cssgradient.io/)

para experimentar.

.hero {

  background: linear-gradient(135deg, \#667eea 0%, \#764ba2 100%);

  color: \#ffffff;

  min-height: 80vh;

  display: flex;

  flex-direction: column;

  justify-content: center;

  align-items: center;

}

---

* Archivo styles.css con sistema de diseño (variables, reset, tipografía).  
* Layout responsivo con Flexbox y Grid.  
* Página funcional en 320px, 768px y 1024px sin scroll horizontal.  
* Hover effects y transiciones en botones y tarjetas.  
* (Reto) Dark mode automático funcionando.

Agregar interactividad al landing page usando JavaScript vanilla del lado del cliente: manipulación del DOM, validación de formularios, navegación dinámica y consumo de APIs. Cerrar el sprint con una Sprint Review donde cada alumno demuestra su producto contra la especificación original.

**Principio SDD:** El Sprint Review NO es "mira qué bonito quedó". Es una verificación sistemática: "mi producto cumple CADA Criterio de Aceptación que definí en la Sesión 1".

---

## Teoría

### JavaScript del lado del cliente (Tema 4.4)

JavaScript es el único lenguaje de programación que los navegadores ejecutan de forma nativa. A diferencia de HTML (estructura) y CSS (presentación), JS maneja el **comportamiento** de la página.

**Conceptos clave para esta práctica:**

#### El DOM (Document Object Model)

El DOM es la representación en memoria del HTML como un árbol de objetos. JavaScript puede leer, modificar, crear y eliminar nodos de este árbol.

// Seleccionar elementos

const hero \= document.getElementById('hero');

const cards \= document.querySelectorAll('.card');

const firstCard \= document.querySelector('.card');

// Modificar contenido

hero.textContent \= 'Nuevo título';

hero.innerHTML \= '\<span\>Título con \<strong\>HTML\</strong\>\</span\>';

// Modificar clases

hero.classList.add('visible');

hero.classList.remove('hidden');

hero.classList.toggle('active');

// Modificar estilos (evitar cuando sea posible, mejor usar clases)

hero.style.backgroundColor \= 'red'; // Evitar

hero.classList.add('highlighted');   // Preferir

#### Event Listeners

Los eventos son acciones del usuario (click, scroll, submit, keydown) o del navegador (load, resize). Un Event Listener es una función que se ejecuta cuando ocurre un evento.

const button \= document.querySelector('.cta-button');

button.addEventListener('click', (event) \=\> {

  console.log('Botón clickeado');

  console.log('Elemento:', event.target);

});

**Eventos comunes:**

| Evento | Se dispara cuando |
| ----- | ----- |
| click | El usuario hace click |
| submit | Se envía un formulario |
| keydown | Se presiona una tecla |
| scroll | Se hace scroll en la página |
| resize | Se redimensiona la ventana |
| DOMContentLoaded | El HTML terminó de cargarse |
| input | El valor de un campo cambia |
| focus / blur | Un campo recibe o pierde el foco |

#### Buenas prácticas con JS en el navegador

1. **Coloca el \<script\> al final del \<body\>** o usa el atributo defer:  
2. \<script src="main.js" defer\>\</script\>  
3. **Separa el JS del HTML.** No uses atributos onclick en el HTML. Usa addEventListener en el JS.  
4. **Usa const por defecto.** Solo usa let si necesitas reasignar. Nunca uses var.  
5. **No dependas de librerías para cosas simples.** No necesitas jQuery ni React para un menú hamburguesa.

### Validación de formularios (Temas 4.5 y 4.6)

La validación en el cliente mejora la usabilidad: el usuario recibe feedback inmediato sin esperar una respuesta del servidor. Pero NUNCA reemplaza la validación del servidor (que no cubrimos en esta práctica).

**Validación nativa de HTML5 (primera capa):**

\<input type="email" id="email" name="email" required\>

\<input type="text" id="name" name="name" required minlength="2" maxlength="100"\>

\<textarea id="message" name="message" required minlength="10"\>\</textarea\>

**Validación con JavaScript (segunda capa, para feedback personalizado):**

const form \= document.getElementById('contact-form');

const emailInput \= document.getElementById('email');

const nameInput \= document.getElementById('name');

form.addEventListener('submit', (e) \=\> {

  // Limpiar errores previos

  clearErrors();

  let isValid \= true;

  // Validar nombre

  if (nameInput.value.trim().length \< 2\) {

    showError(nameInput, 'El nombre debe tener al menos 2 caracteres.');

    isValid \= false;

  }

  // Validar email

  if (\!isValidEmail(emailInput.value)) {

    showError(emailInput, 'Ingresa un correo electrónico válido.');

    isValid \= false;

  }

  if (\!isValid) {

    e.preventDefault(); // Detiene el envío solo si hay errores

  }

});

function isValidEmail(email) {

  // Expresión regular básica para email

  return /^\[^\\s@\]+@\[^\\s@\]+\\.\[^\\s@\]+\$/.test(email);

}

function showError(input, message) {

  const errorSpan \= document.createElement('span');

  errorSpan.className \= 'error-message';

  errorSpan.setAttribute('role', 'alert'); // Accesibilidad: anuncia el error

  errorSpan.textContent \= message;

  input.parentElement.appendChild(errorSpan);

  input.classList.add('input-error');

  input.setAttribute('aria-invalid', 'true');

}

function clearErrors() {

  document.querySelectorAll('.error-message').forEach(el \=\> el.remove());

  document.querySelectorAll('.input-error').forEach(el \=\> {

    el.classList.remove('input-error');

    el.removeAttribute('aria-invalid');

  });

}

**CSS para los estados de error:**

.input-error {

  border-color: \#ef4444;

  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2);

}

.error-message {

  color: \#ef4444;

  font-size: 0.875rem;

  margin-top: 0.25rem;

  display: block;

}

### Páginas dinámicas (Tema 4.5)

Una página dinámica modifica su contenido o comportamiento sin recargar. Esto se logra manipulando el DOM con JavaScript.

**Ejemplo: Menú hamburguesa para mobile**

\<\!-- En el nav \--\>

\<button class="menu-toggle" aria-expanded="false" aria-controls="nav-menu" aria-label="Abrir menú"\>

  \<span class="hamburger-line"\>\</span\>

  \<span class="hamburger-line"\>\</span\>

  \<span class="hamburger-line"\>\</span\>

\</button\>

\<ul id="nav-menu" class="nav-links"\>

  \<li\>\<a href="\#hero"\>Inicio\</a\>\</li\>

  \<li\>\<a href="\#features"\>Características\</a\>\</li\>

  \<li\>\<a href="\#about"\>Acerca de\</a\>\</li\>

  \<li\>\<a href="\#contact"\>Contacto\</a\>\</li\>

\</ul\>

const menuToggle \= document.querySelector('.menu-toggle');

const navMenu \= document.getElementById('nav-menu');

menuToggle.addEventListener('click', () \=\> {

  const isOpen \= menuToggle.getAttribute('aria-expanded') \=== 'true';

  menuToggle.setAttribute('aria-expanded', \!isOpen);

  navMenu.classList.toggle('nav-open');

  // Actualizar texto del aria-label

  menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');

});

// Cerrar el menú al hacer click en un enlace

navMenu.querySelectorAll('a').forEach(link \=\> {

  link.addEventListener('click', () \=\> {

    navMenu.classList.remove('nav-open');

    menuToggle.setAttribute('aria-expanded', 'false');

    menuToggle.setAttribute('aria-label', 'Abrir menú');

  });

});

/\* Mobile: menú oculto por defecto \*/

.nav-links {

  display: none;

  flex-direction: column;

  gap: var(--space-sm);

}

.nav-links.nav-open {

  display: flex;

}

.menu-toggle {

  display: flex;

  flex-direction: column;

  gap: 4px;

  background: none;

  border: none;

  cursor: pointer;

  padding: var(--space-xs);

}

.hamburger-line {

  display: block;

  width: 24px;

  height: 2px;

  background-color: var(--color-text);

  transition: transform 0.3s ease;

}

/\* Desktop: menú visible, botón oculto \*/

@media (min-width: 768px) {

  .nav-links {

    display: flex;

    flex-direction: row;

  }

  .menu-toggle {

    display: none;

  }

}

### Consumo de APIs con Fetch (Tema 4.4)

fetch() es la API nativa del navegador para hacer peticiones HTTP. Devuelve una Promesa (Promise).

// Ejemplo: Obtener datos de una API pública

async function loadTestimonials() {

  try {

    const response \= await fetch('https\://randomuser.me/api/?results=3');

    if (\!response.ok) {

      throw new Error(\`Error HTTP: \${response.status}\`);

    }

    const data \= await response.json();

    renderTestimonials(data.results);

  } catch (error) {

    console.error('Error al cargar testimonios:', error);

    // Mostrar mensaje de error al usuario en el DOM

    const container \= document.getElementById('testimonials');

    container.innerHTML \= '\<p\>No se pudieron cargar los testimonios.\</p\>';

  }

}

function renderTestimonials(users) {

  const container \= document.getElementById('testimonials');

  const html \= users.map(user \=\> \`

    \<article class="card testimonial-card"\>

      \<img

        src="\${user.picture.medium}"

        alt="Foto de \${user.name.first} $user.name.last"width="72"height="72"loading="lazy"><blockquote><p>"Esteproyectocambiómiformadetrabajar.Totalmenterecomendado."</p><footer><cite>${user.name.first} \${user.name.last}\</cite\>

        \</footer\>

      \</blockquote\>

    \</article\>

  \`).join('');

  container.innerHTML \= html;

}

// Ejecutar cuando el DOM esté listo

document.addEventListener('DOMContentLoaded', loadTestimonials);

---

## Ejercicios

### Ejercicio 1: Menú hamburguesa funcional

1. Agrega el botón \<button class="menu-toggle"\> a tu \<nav\>.  
2. Crea el script que alterna la clase nav-open en la lista de enlaces.  
3. Asegúrate de que los atributos ARIA (aria-expanded, aria-label, aria-controls) se actualicen correctamente.  
4. El menú debe cerrarse al hacer click en un enlace.

**Criterio de verificación:** Abre la página en 375px de ancho. El menú debe estar oculto. Al tocar el botón hamburguesa, debe aparecer. Al seleccionar un enlace, debe cerrarse y hacer scroll suave a la sección.

### Ejercicio 2: Validación del formulario de contacto

1. Valida que el nombre tenga al menos 2 caracteres.  
2. Valida que el email tenga formato correcto.  
3. Valida que el mensaje tenga al menos 10 caracteres.  
4. Muestra los mensajes de error como elementos \<span\> inyectados en el DOM (no con alert()).  
5. Agrega role="alert" a los mensajes de error para accesibilidad.  
6. Marca los campos inválidos con aria-invalid="true".

**Criterio de verificación:** Envía el formulario vacío. Deben aparecer 3 mensajes de error. Corrige un campo. Al reenviar, solo deben aparecer los errores restantes. Valida con un lector de pantalla que los errores se anuncien.

### Ejercicio 3: Smooth scrolling

Implementa scroll suave para los enlaces de navegación:

document.querySelectorAll('a\[href^="\#"\]').forEach(anchor \=\> {

  anchor.addEventListener('click', (e) \=\> {

    e.preventDefault();

    const target \= document.querySelector(anchor.getAttribute('href'));

    if (target) {

      target.scrollIntoView({

        behavior: 'smooth',

        block: 'start'

      });

    }

  });

});

**Nota:** Si ya tienes scroll-behavior: smooth en el CSS, el JavaScript no es estrictamente necesario para el scroll. Sin embargo, el JS te permite agregar lógica adicional (como cerrar el menú hamburguesa, actualizar el estado activo del nav, etc.).

---

## Retos

### Reto 1: Testimonios dinámicos con Fetch

Consume la API de [Random User Generator](https://randomuser.me/api/?results=3)

[Enlaces a un sitio externo.](https://randomuser.me/api/?results=3)

e inyecta 3 tarjetas de testimonios en tu landing page.

**Requisitos:**

* Usa async/await con try/catch.  
* Muestra un indicador de carga mientras se obtienen los datos.  
* Si la API falla, muestra un mensaje de error amigable en el DOM.  
* Las tarjetas deben seguir el mismo estilo que tus tarjetas de features.

### Reto 2: Scroll Spy (navegación activa)

Implementa un "scroll spy" que resalte el enlace de la sección actualmente visible:

const sections \= document.querySelectorAll('main section\[id\]');

const navLinks \= document.querySelectorAll('.nav-links a');

const observer \= new IntersectionObserver((entries) \=\> {

  entries.forEach(entry \=\> {

    if (entry.isIntersecting) {

      navLinks.forEach(link \=\> {

        link.classList.remove('active');

        if (link.getAttribute('href') \=== \`\#\${entry.target.id}\`) {

          link.classList.add('active');

        }

      });

    }

  });

}, {

  rootMargin: '-50% 0px \-50% 0px' // Activa cuando la sección está en el centro

});

sections.forEach(section \=\> observer.observe(section));

.nav-links a.active {

  color: var(--color-primary);

  font-weight: 600;

}

### Reto 3: Animación de aparición al hacer scroll

Usa IntersectionObserver para animar las secciones cuando entran en el viewport:

const animatedElements \= document.querySelectorAll('.animate-on-scroll');

const scrollObserver \= new IntersectionObserver((entries) \=\> {

  entries.forEach(entry \=\> {

    if (entry.isIntersecting) {

      entry.target.classList.add('visible');

      scrollObserver.unobserve(entry.target); // Solo animar una vez

    }

  });

}, {

  threshold: 0.15

});

animatedElements.forEach(el \=\> scrollObserver.observe(el));

.animate-on-scroll {

  opacity: 0;

  transform: translateY(30px);

  transition: opacity 0.6s ease, transform 0.6s ease;

}

.animate-on-scroll.visible {

  opacity: 1;

  transform: translateY(0);

}

/\* Respetar preferencia de movimiento reducido \*/

@media (prefers-reduced-motion: reduce) {

  .animate-on-scroll {

    opacity: 1;

    transform: none;

    transition: none;

  }

}

---

## Sprint Review

### Formato (3 minutos por alumno)

1. **Demo en vivo (2 min):** Muestra tu landing page funcionando en mobile y desktop.  
2. **Verificación contra la spec (1 min):** Abre tu backlog.md y verifica frente a la clase al menos 3 Criterios de Aceptación clave.

### Rúbrica de evaluación

| Criterio | Peso | Excelente (10) | Suficiente (7) | Insuficiente (4) |
| ----- | ----- | ----- | ----- | ----- |
| **Estructura HTML5 semántica** | 15% | Uso correcto de todos los landmarks, jerarquía de encabezados perfecta, 0 errores W3C | Usa etiquetas semánticas con errores menores | Usa \<div\> para todo, sin semántica |
| **Estilos CSS y diseño visual** | 15% | Variables CSS, tipografía intencional, paleta coherente, hover effects | Estilos básicos aplicados, responsive funcional | Estilos inline o mínimos, no responsive |
| **Layout responsivo** | 20% | Mobile-first, Grid \+ Flexbox, funcional en 320px-1280px sin scroll horizontal | Responsive con media queries pero con problemas menores | No responsive o con desbordamientos |
| **JavaScript funcional** | 20% | Menú hamburguesa \+ validación \+ smooth scroll, todo funcional | Al menos 2 de 3 funcionalidades implementadas | JS mínimo o no funcional |
| **Accesibilidad** | 15% | Lighthouse \>= 90, ARIA correctos, navegable por teclado, contraste suficiente | Lighthouse \>= 70, atributos alt presentes, labels en formulario | Sin consideraciones de accesibilidad |
| **Metodología Agile/SDD** | 15% | Backlog completo con US, CA, tareas. Sprint Review verificable contra spec | Backlog presente pero incompleto o sin CA claros | Sin backlog o sin estructura agile |

### Definition of Done (aplica a TODAS las User Stories)

* HTML validado sin errores (W3C Validator).  
* Score de accesibilidad \>= 90 (Lighthouse).  
* Página funcional sin scroll horizontal en 320px, 768px y 1024px.  
* Navegación por teclado completa (Tab \+ Enter).  
* JavaScript sin errores en la consola del navegador.  
* Contenido real del proyecto (no "Lorem ipsum").

---

mi-landing-page/

  backlog.md          \<- User Stories, CA y Tareas

  index.html          \<- HTML semántico

  styles.css          \<- Estilos responsive con variables CSS

  main.js             \<- Interactividad (menú, validación, etc.)

  accesibilidad-notas.md  \<- (Reto) Notas de prueba con lector de pantalla

