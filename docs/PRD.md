# PRD: Boticaria Mesoamericana — Landing Page y Herbario Digital

**Documento de Requisitos del Producto (PRD)**  
**Versión:** 1.0  
**Fecha:** 30 de noviembre de 2026  
**Referencias del proyecto:**
- Maquetación, estilos, JS y calidad: [`docs/HTML5.md`](HTML5.md)
- Usuarios objetivo: [`docs/perfiles_de_usuario.md`](perfiles_de_usuario.md)
- Contenido botánico y sinergias: [`docs/Plantas.md`](Plantas.md)
- Dirección visual y paleta cromática: [`docs/GuiaDeArte.md`](GuiaDeArte.md)
- Referencia tipográfica y de ornamentos botánicos: [`assets/Captura de pantalla 2026-11-30 184644.png`](../assets/Captura%20de%20pantalla%202026-11-30%20184644.png)

---

## 1. Visión y Propósito del Producto

### 1.1 Resumen Ejecutivo
Crear una página web tipo *landing page* informativa e interactiva sobre **boticaria mesoamericana** (herbolaria medicinal prehispánica y elaboración de preparados tradicionales). El sitio funcionará como puerta de entrada al proyecto, presentando su propuesta *cozy* y educativa, un compendio visual de plantas medicinales con sus propiedades y sinergias, el contexto cultural detrás de la boticaria y un canal de contacto.

### 1.2 Principios Rectores
1. **Ligereza y permanencia (100% estática en cliente):** Construida con HTML5 semántico, CSS3 moderno y JavaScript *vanilla*, sin depender de servidores externos ni hardware dedicado para funcionar.
2. **Estética artesanal y botánica:** Fidelidad a la ilustración botánica 2D cálida descrita en [`GuiaDeArte.md`](GuiaDeArte.md), evitando interfaces genéricas o frías.
3. **Accesibilidad y estándares web:** Cumplimiento estricto de semántica HTML5, diseño *Mobile-First* y pautas WCAG (puntuación >= 90 en Lighthouse).

---

## 2. Usuarios Objetivo (User Personas)

El diseño, tono, rendimiento y contenido de la página responden directamente a los tres perfiles definidos en [`docs/perfiles_de_usuario.md`](perfiles_de_usuario.md):

| Persona | Perfil Clave | Necesidad / Objetivo | Cómo responde el producto |
| :--- | :--- | :--- | :--- |
| **Pato** (24 años) | Sin PC dedicada a videojuegos; disfruta experiencias *cozy*, animales, aprender cosas nuevas y contenido profundo. | Relajarse al llegar a casa explorando algo tranquilo pero con un poco de reto intelectual. | Sitio ligero accesible desde cualquier navegador o móvil; fichas botánicas educativas y guía de sinergias que invitan a descubrir combinaciones sin presión. |
| **Lía** (28 años) | Creadora en Twitch/TikTok; tomó un curso de herbolaria; apasionada por la mitología, el folklore y el cuidado de plantas. | Prioriza experiencias visualmente llamativas y ricas en folklore para compartir con su comunidad. | Ilustraciones botánicas protagonistas con paleta cálida de pergamino/terracota, nomenclatura náhuatl (*Cempoalxóchitl*, *Acahual*, *Metl*, *Tzompotonic*) y contexto cultural atractivo en pantalla. |
| **Bob** (22 años) | En proceso de graduación, poco tiempo libre; sufrió el cierre de servidores de su juego favorito; ama la naturaleza. | Busca algo tranquilo, de sesiones cortas y **que no dependa de servidores que puedan cerrar**. | Arquitectura estática *client-side* (HTML/CSS/JS) desplegable en cualquier hosting estático o ejecutable en local; lectura rápida por secciones claras y tarjetas autocontenidas. |

---

## 3. Arquitectura de la Información y Maquetación HTML5

Siguiendo [`docs/HTML5.md`](HTML5.md), la página debe usar **etiquetas semánticas HTML5**, un único `<h1>`, jerarquía de encabezados sin saltos (`h1 > h2 > h3`) y la **regla de oro**: *cada sección responde UNA pregunta del usuario*.

### 3.1 Estructura Semántica General

```text
<!DOCTYPE html>
<html lang="es">
  <head> ... (meta charset, viewport, description, Google Fonts, styles.css) </head>
  <body>
    <header>
      <nav aria-label="Navegación principal"> ... (logo, botón hamburguesa, enlaces ancla) </nav>
    </header>
    <main>
      <section id="hero" aria-labelledby="hero-title"> ... </section>
      <section id="features" aria-labelledby="features-title"> ... </section>
      <section id="herbario" aria-labelledby="herbario-title"> ... </section>
      <section id="sinergias" aria-labelledby="sinergias-title"> ... </section>
      <section id="about" aria-labelledby="about-title"> ... </section>
      <section id="contact" aria-labelledby="contact-title"> ... </section>
    </main>
    <footer> ... </footer>
    <script src="main.js" defer></script>
  </body>
</html>
```

### 3.2 Desglose por Secciones

1. **Encabezado y Navegación (`<header>` + `<nav>`)**
   - **Pregunta que responde:** *¿Dónde estoy y cómo me muevo por la página?*
   - **Contenido:** Identidad visual/título del proyecto a la izquierda y lista de enlaces ancla (`#hero`, `#features`, `#herbario`, `#sinergias`, `#about`, `#contact`) a la derecha en escritorio. En móvil, botón hamburguesa accesible (`<button class="menu-toggle">`).

2. **Hero (`<section id="hero">`)**
   - **Pregunta que responde:** *¿De qué trata este proyecto en los primeros 5 segundos?*
   - **Contenido:** `<h1 id="hero-title">` con el nombre del proyecto, subtítulo breve evocador de la boticaria mesoamericana (*cozy*, ancestral y sin servidores) y un CTA principal (`<a href="#herbario" class="cta-button">Explorar el Herbario</a>`) más enlace secundario a `#contact`.

3. **Pilares de la Boticaria (`<section id="features">`)**
   - **Pregunta que responde:** *¿Qué ofrece esta experiencia?*
   - **Contenido:** Grilla de tarjetas (`<article class="card">`) enfocadas en los intereses de los usuarios:
     - *Herbolaria Ancestral:* Conocimiento botánico mesoamericano documentado.
     - *Sinergias y Preparados:* Combinación de bases estabilizadoras y plantas activas con reto controlado.
     - *Experiencia Cozy y Permanente:* Ritmo pausado, estética artesanal y funcionamiento ligero sin servidores.

4. **Compendio Botánico / Herbario (`<section id="herbario">`)**
   - **Pregunta que responde:** *¿Qué plantas medicinales puedo conocer y utilizar?*
   - **Contenido:** Tarjetas `<article class="card">` con `<figure>` y `<figcaption>` utilizando los assets ilustrados actuales de `assets/` y la información real de [`docs/Plantas.md`](Plantas.md):
     - **Acahual** (*Árnica Mexicana* — `Heterotheca inuloides`) — [`assets/Acahual.png`](../assets/Acahual.png): Reparador físico para traumatismos y heridas.
     - **Cempoalxóchitl** (*Cempasúchil* — `Tagetes erecta`) — [`assets/Cempoalxochitl.png`](../assets/Cempoalxochitl.png): Base estabilizadora y catalizador seguro.
     - **Metl** (*Maguey* — `Agave spp.`) — [`assets/Metl.png`](../assets/Metl.png): Aglutinante y vehículo tópico antiséptico.
     - **Tzompotonic** (*Gordolobo* — `Pseudognaphalium obtusifolium`) — [`assets/Tzompotonic.png`](../assets/Tzompotonic.png): Purificador sistémico y respiratorio.
   - **Nota:** Incluir un `<aside>` breve o filtro por categoría terapéutica (*Bases*, *Traumatismos*, *Respiratorio*) para enriquecer la exploración de Pato y Lía sin saturar la vista.

5. **Guía Rápida de Sinergias (`<section id="sinergias">`)**
   - **Pregunta que responde:** *¿Cómo se combinan las plantas para crear remedios?*
   - **Contenido:** Tabla semántica (`<table>`, `<thead>`, `<tbody>`, `scope="col"`) o tarjetas comparativas basadas en la guía de [`docs/Plantas.md`](Plantas.md) (ej. *Cataplasma Curativa* = Metl + Acahual; *Infusión Purificadora* = Cempoalxóchitl + Tzompotonic).

6. **Acerca del Proyecto (`<section id="about">`)**
   - **Pregunta que responde:** *¿Cuál es la historia y motivación detrás de la boticaria?*
   - **Contenido:** Layout de dos columnas en desktop (columna visual/ilustración + texto narrativo sobre el rescate del folklore mesoamericano y el enfoque *cozy* offline-friendly) y apilado vertical en móvil.

7. **Contacto y Comunidad (`<section id="contact">`)**
   - **Pregunta que responde:** *¿Cómo puedo enviar dudas, sugerencias o colaborar?*
   - **Contenido:** Formulario `<form id="contact-form">` con campos `Nombre`, `Correo electrónico` y `Mensaje`, cada uno con su `<label for="...">` explícito y botón `<button type="submit">`.

8. **Pie de página (`<footer>`)**
   - **Contenido:** Derechos de autor (`&copy; 2026`), enlaces rápidos a secciones y nota de atribución cultural/botánica.

---

## 4. Diseño Visual y Estilos CSS

Siguiendo [`docs/HTML5.md`](HTML5.md) y [`docs/GuiaDeArte.md`](GuiaDeArte.md):

### 4.1 Metodología y Layout
- **Mobile-First:** Estilos base diseñados para pantallas `< 640px` (320px mínimo sin desbordamiento horizontal). Media queries progresivas con `min-width`: `640px`, `768px` (tablets), `1024px` (laptops) y `1280px` (escritorio).
- **Reset mínimo:** `box-sizing: border-box` global, `margin: 0; padding: 0;`, `html { scroll-behavior: smooth; }`, imágenes responsivas (`max-width: 100%; height: auto; display: block;`).
- **Flexbox:** Barra de navegación (`justify-content: space-between; align-items: center`), centrado del Hero y enlaces del Footer.
- **CSS Grid:** Grillas de tarjetas en `#features` y `#herbario` (`1fr` en móvil, `repeat(2, 1fr)` en `>= 768px`, `repeat(3, 1fr)` o `repeat(4, 1fr)` según sección en `>= 1024px`).

### 4.2 Sistema de Diseño (Variables CSS en `:root`)
Paleta extraída de [`docs/GuiaDeArte.md`](GuiaDeArte.md) para armonizar con las ilustraciones botánicas:

| Variable CSS | Valor Hex | Uso en Interfaz |
| :--- | :--- | :--- |
| `--color-bg` | `#FAF5E8` | Fondo principal (Pergamino claro) |
| `--color-bg-alt` | `#EFE6D5` | Fondo alternativo / ranuras / tarjetas secundarias (Papel artesanal) |
| `--color-text` | `#3B2F28` | Texto principal y marcos (Tierra / Madera oscura, evita negro puro) |
| `--color-text-muted` | `#6E5D4F` | Texto secundario, subtítulos y bordes sutiles (Sepia suave) |
| `--color-primary` | `#A65E46` | Botones CTA y acentos principales (Terracota / Barro cocido) |
| `--color-primary-hover` | `#8C4A32` | Estado hover de CTA (Cacao / Corteza cálida) |
| `--color-accent-cool` | `#3B6E8C` | Acentos de agua, infusiones y foco (Azul añil) |
| `--color-accent-herb` | `#5A8F9E` | Etiquetas de sinergia / maguey (Turquesa apagado) |
| `--color-accent-gold` | `#D9A441` | Destacados cálidos (Ocre miel) |
| `--color-border` | `#E3DFCC` | Bordes de tarjetas y divisores |

### 4.3 Tipografía, Ornamentos Botánicos, Animaciones y Modo Oscuro
- **Tipografía (inspirada en [`assets/Captura de pantalla 2026-11-30 184644.png`](../assets/Captura%20de%20pantalla%202026-11-30%20184644.png)):**
  - **Títulos y encabezados (`h1`, `h2`):** Serif condensada de estilo botánico *vintage* / *Art Nouveau* con alto contraste y remates estilizados (por ejemplo, **Cinzel** o **Cormorant Garamond** en Google Fonts, con `letter-spacing` cuidado y uso de mayúsculas en el título principal y cartelas).
  - **Acentos caligráficos:** Fuente script delicada (por ejemplo, **Pinyon Script** o itálica de **Cormorant Garamond**) para artículos cortos o detalles ornamentales (ej. *"La"* sobre el título principal o notas de época).
  - **Cuerpo de texto:** **Inter** para máxima legibilidad en fichas, tablas y formularios, respetando la escala modular **1.25 (Major Third)**: `body` `1rem`, `h3` `1.25rem`, `h2` `1.563rem`, `h1` `2.441rem–3rem`.
- **Detalles de Naturaleza y Enmarcado Botánico:**
  - **Cartela principal en el Hero:** Marco tipo etiqueta de botica antigua con fondo terracota (`#A65E46`) y borde escalonado multilínea (turquesa apagado `#5A8F9E`, pergamino `#FAF5E8` y contorno oscuro `#3B2F28`), evocando el estilo de la referencia visual.
  - **Ornamentos orgánicos (mandarinas, flores y follaje):** Ilustraciones o SVGs botánicos de ramas con hojas verdes, flores blancas y frutos cítricos/mandarinas cálidas (`#FF9C00` / `#FF8300`) enmarcando el Hero y apareciendo de forma sutil en separadores de sección o esquinas de tarjetas.
  - **Regla de accesibilidad y responsividad para ornamentos:** Todo elemento puramente decorativo llevará `aria-hidden="true"` (y `alt=""` si es `<img>`), y se escalará o recortará de forma segura en móvil (`320px`) para no generar scroll horizontal ni tapar texto.
- **Microinteracciones:** Transiciones suaves en botones CTA y elevación sutil (`translateY(-4px)`) en tarjetas `.card:hover`, además de animación `fade-in` en el Hero.
- **Movimiento reducido:** Regla obligatoria `@media (prefers-reduced-motion: reduce)` para desactivar animaciones y transiciones si el usuario lo prefiere.
- **Dark Mode (Reto recomendado):** Soporte opcional mediante `@media (prefers-color-scheme: dark)` ajustando las variables de `:root` a tonos tierra nocturnos manteniendo contraste mínimo de **4.5:1**.

---

## 5. Interactividad con JavaScript (Vanilla JS)

Todo el comportamiento residirá en `main.js` enlazado con `<script src="main.js" defer></script>`, sin atributos inline (`onclick`) y usando `const` por defecto:

1. **Menú hamburguesa responsivo:**
   - Alterna la clase `.nav-open` en `#nav-menu`.
   - Actualiza dinámicamente `aria-expanded` (`true`/`false`) y `aria-label` (`Abrir menú` / `Cerrar menú`).
   - Se cierra automáticamente al hacer clic en cualquier enlace de navegación.
2. **Validación del formulario de contacto en cliente:**
   - Validación nativa HTML5 (`required`, `type="email"`, `minlength`) como primera capa.
   - Validación personalizada en evento `submit`:
     - Nombre: mínimo 2 caracteres.
     - Correo: formato válido mediante expresión regular.
     - Mensaje: mínimo 10 caracteres.
   - Inyección de errores en el DOM mediante `<span class="error-message" role="alert">` y atributo `aria-invalid="true"` en los campos inválidos (prohibido usar `alert()`).
3. **Navegación fluida y Scroll Spy:**
   - Desplazamiento suave (`scrollIntoView({ behavior: 'smooth' })`) coordinado con el cierre del menú móvil.
   - *Scroll Spy* con `IntersectionObserver` para marcar con clase `.active` el enlace de la sección visible en el viewport.
4. **Filtro interactivo de Herbario (Valor agregado para Pato y Lía):**
   - Botones accesibles (`aria-pressed`) para filtrar las fichas del herbario por función terapéutica (*Todas*, *Bases*, *Traumatismos*, *Respiratorio*) manipulando el DOM sin recargar la página.

---

## 6. Requisitos de Accesibilidad y Calidad (WCAG)

De acuerdo con la lista de verificación de [`docs/HTML5.md`](HTML5.md):
- Un solo `<h1>` por página y jerarquía estricta `h1 > h2 > h3`.
- Atributo `lang="es"` en `<html>`.
- Todos los `<img>` con `alt` descriptivo (describiendo la planta y sus rasgos botánicos).
- Todos los campos del formulario con `<label for="...">` asociado.
- Navegación completa por teclado (`Tab` + `Enter`) con estados `:focus-visible` claramente visibles.
- Landmarks semánticos (`<nav>`, `<main>`, `<footer>`) con `aria-label` o `aria-labelledby` donde corresponda.
- Contraste mínimo **4.5:1** en texto normal.
- Validación en **W3C Markup Validation Service** con **0 errores y 0 warnings**.
- Auditoría en **Chrome Lighthouse (Accessibility)** con puntuación **>= 90**.

---

## 7. Product Backlog (User Stories y Criterios de Aceptación)

| ID | User Story | Criterios de Aceptación (CA) |
| :--- | :--- | :--- |
| **US-01** | **Como** visitante (Pato/Lía/Bob), **quiero** ver un encabezado atractivo (*hero*) con el nombre de la boticaria, tipografía botánica *vintage* y ornamentos naturales (ramas, flores y mandarinas), **para** entender de qué trata el proyecto en los primeros 5 segundos y sentirme inmerso en su estética. | **CA-1:** Existe `<section id="hero" aria-labelledby="hero-title">` con `<h1>` y `<p>` con contenido real.<br>**CA-2:** Existe un enlace CTA visible que dirige a `#herbario`.<br>**CA-3:** El texto e imagen/fondo tienen contraste >= 4.5:1 y los ornamentos decorativos usan `aria-hidden="true"` sin causar scroll horizontal en `320px`. |
| **US-02** | **Como** usuario móvil o de escritorio, **quiero** una barra de navegación con enlaces ancla y menú hamburguesa en pantallas pequeñas, **para** moverme rápido entre secciones sin esfuerzo. | **CA-1:** `<nav aria-label="Navegación principal">` usa Flexbox.<br>**CA-2:** En `< 768px` el menú se oculta y se abre/cierra con `<button class="menu-toggle">` actualizando `aria-expanded`.<br>**CA-3:** Al hacer clic en un enlace, el menú se cierra y hace scroll suave a la sección. |
| **US-03** | **Como** jugador casual (Pato/Bob), **quiero** ver los pilares de la boticaria en tarjetas claras, **para** saber rápidamente qué ofrece la experiencia. | **CA-1:** `<section id="features">` contiene al menos 3 `<article class="card">`.<br>**CA-2:** Usa CSS Grid responsivo (1 columna móvil, 2 tablet, 3 desktop) sin scroll horizontal. |
| **US-04** | **Como** entusiasta de la herbolaria y folklore (Lía/Pato), **quiero** explorar fichas ilustradas de las plantas mesoamericanas con sus nombres en náhuatl y propiedades, **para** aprender sobre cada especie y sus usos. | **CA-1:** `<section id="herbario">` muestra las 4 plantas ilustradas (`Acahual.png`, `Cempoalxochitl.png`, `Metl.png`, `Tzompotonic.png`) dentro de `<figure>` y `<figcaption>`.<br>**CA-2:** Todas las imágenes tienen `alt` descriptivo y `loading="lazy"`.<br>**CA-3:** Incluye filtro por categoría funcional con `aria-pressed`. |
| **US-05** | **Como** jugador que busca un reto ligero (Pato), **quiero** consultar una guía rápida de sinergias entre plantas base y activas, **para** entender cómo se combinan los preparados sin toxicidad. | **CA-1:** `<section id="sinergias">` presenta combinaciones reales de `Plantas.md` en estructura semántica accesible.<br>**CA-2:** Se visualiza correctamente desde 320px hasta 1280px sin desbordamiento. |
| **US-06** | **Como** visitante interesado en la cultura mesoamericana (Lía), **quiero** leer la sección "Acerca del Proyecto", **para** conocer la inspiración histórica y artística de la boticaria. | **CA-1:** `<section id="about">` usa layout de 2 columnas en desktop y stack vertical en móvil.<br>**CA-2:** Contenido 100% real (sin "Lorem ipsum"). |
| **US-07** | **Como** usuario que desea comunicarse con el equipo, **quiero** un formulario de contacto con validación clara en pantalla, **para** enviar mensajes sin errores ni recargas bruscas. | **CA-1:** `<form id="contact-form">` tiene `<label for>` en Nombre, Correo y Mensaje.<br>**CA-2:** Al enviar datos inválidos, se inyectan `<span class="error-message" role="alert">` y `aria-invalid="true"` sin usar `alert()`. |
| **US-08** | **Como** usuario que navega hasta el final, **quiero** un pie de página ordenado, **para** acceder a enlaces rápidos e información del proyecto. | **CA-1:** `<footer>` estilizado con Flexbox, fondo oscuro acorde a la paleta (`#3B2F28`), copyright y enlaces funcionales. |

---

## 8. Estructura de Entregables y Definition of Done (DoD)

### 8.1 Estructura de Archivos Esperada
```text
MaoMao/
  index.html              <- Maquetación HTML5 semántica
  styles.css              <- Sistema de diseño, variables :root y layout Mobile-First
  main.js                 <- Menú hamburguesa, validación, filtro y Scroll Spy
  assets/                 <- Ilustraciones botánicas (Acahual, Cempoalxochitl, Metl, Tzompotonic)
  docs/
    PRD.md                <- Este documento de requisitos
    HTML5.md              <- Guía técnica y rúbrica
    perfiles_de_usuario.md<- User Personas
    Plantas.md            <- Compendio botánico
    GuiaDeArte.md         <- Paleta y dirección de arte
```

### 8.2 Definition of Done (Aplica a todas las User Stories)
- [ ] HTML validado con **0 errores y 0 warnings** en el W3C Markup Validation Service.
- [ ] Puntuación de **Accesibilidad >= 90** en Chrome Lighthouse.
- [ ] Layout funcional y legible en **320px, 768px, 1024px y 1280px** sin scroll horizontal.
- [ ] Navegación completa por teclado (`Tab` + `Enter`) y estados `:focus-visible` activos.
- [ ] Consola del navegador libre de errores de JavaScript.
- [ ] Contenido 100% real basado en `Plantas.md`, `GuiaDeArte.md` y `perfiles_de_usuario.md`.
