# Guía de Arte

Descripción del estilo visual y características técnicas del arte utilizado en los assets actuales del proyecto (`assets/`).

---

## 1. Estilo Artístico General

Los assets utilizan una **ilustración botánica 2D estilizada (pintura digital)** que combina la legibilidad de una lámina de herbolaria con un acabado cálido, artesanal y accesible.

* **Trazado y contornos (Lineart):**
  * Líneas limpias de grosor medio y trazo orgánico ligeramente variable.
  * **Contornos coloreados** en lugar de negro puro: se adaptan a la paleta de cada zona (marrón cálido/terracota para flores cálidas, verde oscuro para follaje, gris verdoso u ocre suave en plantas de tonos apagados).
* **Color, iluminación y textura:**
  * Paletas naturales y armónicas con degradados suaves y pinceladas sutiles.
  * **Textura granulada fina** en rellenos y sombreados que evoca papel de acuarela, gouache o lápiz digital, evitando acabados planos o plásticos.
  * Iluminación difusa (principalmente superior/izquierda) con brillos puntuales suaves en bordes de pétalos y nervaduras.
* **Composición y presentación:**
  * Elementos **aislados y centrados sobre fondo blanco limpio**, sin sombras proyectadas en el suelo, listos para funcionar tanto como ilustraciones de compendio como íconos de inventario.
  * Siluetas claras y rasgos botánicos distintivos que facilitan el reconocimiento rápido de cada planta.

---

## 2. Desglose de Assets Actuales y Paletas Hexadecimales

### `Acahual.png` — Acahual (*Árnica Mexicana*)
* **Composición:** Tallo vertical ligeramente curvado con vellosidades finas visibles, tres hojas lobuladas/dentadas con nervaduras marcadas y una flor grande tipo margarita en vista tres cuartos frontal.
* **Paleta:**
  * **Pétalos:** `#FFCE00` (amarillo dorado luz), `#FFB200` (amarillo ámbar), `#FF9C00` (ámbar medio), `#FC8400` (naranja suave en sombras).
  * **Centro y contorno floral:** `#CB5203` (naranja terracota), `#AF4005` / `#9F3A07` (marrón rojizo cálido).
  * **Follaje y tallo:** `#85AB36` / `#7FA335` (verde hoja claro), `#709734` (verde medio), `#568029` (verde sombra), `#3D510C` (contorno verde oliva oscuro).

### `Cempoalxochitl.png` — Cempoalxóchitl (*Cempasúchil*)
* **Composición:** Tallo verde liso ligeramente sinuoso con hojas pinnadas de foliolos estrechos y aserrados, coronado por una inflorescencia globosa y densa formada por capas de pétalos ondulados.
* **Paleta:**
  * **Pétalos:** `#FFAE02` (dorado en bordes iluminados), `#FF9C00` (naranja claro), `#FF8300` (naranja cempasúchil base), `#FF6D00` (naranja intenso), `#FE5400` (naranja rojizo en pliegues).
  * **Contorno y profundidad floral:** `#CC3C01`, `#B32701`, `#9D2504` (terracota / rojo quemado).
  * **Follaje y tallo:** `#818229` (oliva luminoso en puntas), `#576B20` / `#51510B` (verde oliva medio), `#3C3E05` (contorno verde oliva oscuro).

### `Metl.png` — Metl (*Maguey*)
* **Composición:** Penca individual carnosa dispuesta en diagonal ascendente, mostrando el corte fibroso en la base, el cuerpo alargado hacia una punta afilada y espinas marginales regulares.
* **Paleta:**
  * **Cuerpo (verde glauco):** `#A1C694` (luz salvia), `#82AE87` (verde claro), `#6E9D85` (verde glauco base), `#5D8B7A` / `#578272` (sombra media), `#3E685E` (sombra profunda azulada).
  * **Base cortada:** `#E3DFCC` (crema hueso), `#CDCBB6` (beige grisáceo).
  * **Espinas y contorno:** `#56391D` (marrón oscuro firme).

### `Tzompotonic.png` — Tzompotonic (*Gordolobo*)
* **Composición:** Tallo ramificado en la parte superior en un ramillete de múltiples cabezuelas florales pequeñas y redondeadas de aspecto esponjoso, acompañado de hojas alargadas y suavemente onduladas.
* **Paleta:**
  * **Flores:** `#FDF7E0` (marfil claro), `#FFF3CE` (crema cálido), `#E5CA9C` (ocre arena suave), `#A16B2B` (ocre dorado en contornos y sombras).
  * **Tallo y hojas (salvia polvoso):** `#E1E4CF` (luz verde blanquecina), `#C7D0B6` / `#BBC7AD` (salvia muy claro), `#AEB99E` / `#97A085` (salvia medio), `#80876E` / `#697259` (sombra y contorno verde grisáceo).

---

## 3. Paleta de Sinergia (Colores Recomendados)

Colores pensados para armonizar con los assets actuales en interfaz (UI), fondos de compendio, efectos y futuras plantas o ingredientes:

* **Superficies, fondos y tipografía (neutros cálidos):**
  * `#FAF5E8` — **Pergamino claro:** Fondo suave para fichas de herbario o paneles sin competir con los tonos crema de *Tzompotonic*.
  * `#EFE6D5` — **Papel artesanal / Arena:** Tarjetas secundarias, ranuras de inventario o separadores.
  * `#3B2F28` — **Tierra / Madera oscura:** Ideal para texto principal y marcos de UI, manteniendo la calidez del *lineart* sin usar negro puro.
  * `#6E5D4F` — **Sepia suave:** Texto secundario, subtítulos y bordes sutiles.
* **Acentos fríos (contraste equilibrado):**
  * `#3B6E8C` — **Azul añil / Agua:** Complementario directo de los naranjas (`#FF8300`, `#FF6D00`) de *Cempoalxochitl* y *Acahual*; útil para iconos de agua, infusiones o estados calmantes.
  * `#5A8F9E` — **Turquesa apagado:** Enlaza de forma natural con el verde glauco (`#6E9D85`) de *Metl*.
  * `#7B4B6A` — **Ciruela / Bugambilia apagada:** Complementario suave de los dorados (`#FFCE00`) y salvia (`#AEB99E`); útil para flores violáceas o indicadores de riesgo/toxicidad controlada.
* **Tonos tierra y cálidos de soporte (para cortezas, raíces y resinas):**
  * `#A65E46` — **Terracota / Barro cocido:** Armoniza con los contornos cálidos (`#AF4005`, `#56391D`) y funciona bien para vasijas, morteros o flores rojizas.
  * `#8C4A32` — **Cacao / Corteza cálida:** Base natural para ingredientes leñosos o semillas.
  * `#D9A441` — **Ocre miel:** Puente cromático entre el amarillo vibrante de *Acahual* y los tonos pastel de *Tzompotonic*.

---

## 4. Pautas de Consistencia para Nuevos Assets

Para mantener la cohesión visual al incorporar nuevas plantas o ingredientes:

1. **Fondo y encuadre:** Mantener el objeto aislado sobre fondo limpio (sin escenario ni sombra de suelo) y centrado con buen margen.
2. **Contorno armónico:** Usar siempre *lineart* coloreado acorde al tono del material (evitar negro puro).
3. **Acabado textural:** Conservar el sombreado suave con grano fino y evitar estilos puramente vectoriales o fotorrealistas.
4. **Legibilidad:** Priorizar los rasgos botánicos más reconocibles de cada especie (forma de hoja, inflorescencia, corteza o fruto) para que se distingan con claridad incluso en tamaño reducido.
