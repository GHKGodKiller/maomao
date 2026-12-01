/* ==========================================================================
   Xochitlalli — Boticaria Mesoamericana
   Lógica de navegación, herbario digital, minijuego del molcajete y validación
   ========================================================================== */

'use strict';

const CATEGORY_LABELS = {
  bases: 'Bases y Catalizadores',
  traumatismos: 'Traumatismos y Piel',
  respiratorio: 'Respiratorio y Purificación',
  digestivo: 'Digestivo y Fiebre',
  nervioso: 'Nervioso y Vitalidad',
};

const PLANTS = [
  // 1. Bases, Vehículos y Catalizadores
  {
    id: 'cempoalxochitl',
    name: 'Cempoalxóchitl',
    commonName: 'Cempasúchil',
    scientificName: 'Tagetes erecta',
    category: 'bases',
    role: 'Base estabilizadora / Catalizador seguro',
    properties:
      'Antiinflamatoria, antibacteriana y antiespasmódica leve. Estabiliza fórmulas complejas sin generar reacciones cruzadas.',
    image: 'assets/Cempoalxochitl.png',
    alt: 'Ilustración botánica de Cempoalxóchitl con inflorescencia naranja globosa y hojas pinnadas verde oliva',
    risk: false,
  },
  {
    id: 'metl',
    name: 'Metl',
    commonName: 'Maguey',
    scientificName: 'Agave spp.',
    category: 'bases',
    role: 'Aglutinante y vehículo tópico',
    properties:
      'Antiséptico potente y cicatrizante. Su savia natural y pulpa funcionan como aglutinante ideal para cataplasmas y ungüentos.',
    image: 'assets/Metl.png',
    alt: 'Ilustración botánica de una penca carnosa de Metl verde glauco con espinas marginales',
    risk: false,
  },
  {
    id: 'nopalli',
    name: 'Nopalli',
    commonName: 'Nopal',
    scientificName: 'Opuntia spp.',
    category: 'bases',
    role: 'Vehículo refrescante e hidratante',
    properties:
      'Rico en mucílagos con efecto calmante y antiinflamatorio. Ideal para emplastos contra quemaduras e irritaciones dérmicas.',
    image: 'assets/Nopalli.svg',
    alt: 'Ilustración botánica de Nopalli mostrando penca verde con tuna rojiza y espinas sutiles',
    risk: false,
  },
  {
    id: 'chian',
    name: 'Chían',
    commonName: 'Chía',
    scientificName: 'Salvia hispanica',
    category: 'bases',
    role: 'Espesante líquido para infusiones y tónicos',
    properties:
      'Sus semillas hidratadas recubren y calman mucosas irritadas del estómago y garganta, aportando energía sostenida.',
    image: 'assets/Chian.svg',
    alt: 'Ilustración botánica de Chían con espiga de flores azul añil y semillas oscuras',
    risk: false,
  },

  // 2. Traumatismos, Heridas y Piel
  {
    id: 'acahual',
    name: 'Acahual',
    commonName: 'Árnica Mexicana',
    scientificName: 'Heterotheca inuloides',
    category: 'traumatismos',
    role: 'Reparador físico directo',
    properties:
      'Utilizada tradicionalmente para tratar traumatismos, contusiones, desinflamar tejidos y ayudar a sanar heridas abiertas.',
    image: 'assets/Acahual.png',
    alt: 'Ilustración botánica de Acahual con flor dorada tipo margarita y tallo verde velloso',
    risk: false,
  },
  {
    id: 'tepezcohuite',
    name: 'Tepezcohuite',
    commonName: 'Árbol de la piel',
    scientificName: 'Mimosa tenuiflora',
    category: 'traumatismos',
    role: 'Regenerador celular avanzado',
    properties:
      'Su corteza pulverizada posee acción antimicrobiana, analgésica y regeneradora para quemaduras y heridas profundas.',
    image: 'assets/Tepezcohuite.svg',
    alt: 'Ilustración botánica de Tepezcohuite con corteza cacao, hojas finas y flores espigadas crema',
    risk: false,
  },
  {
    id: 'chichipince',
    name: 'Chichipince',
    commonName: 'Coralillo',
    scientificName: 'Hamelia patens',
    category: 'traumatismos',
    role: 'Desinfectante cutáneo y antifúngico',
    properties:
      'Antibacteriana, cicatrizante y antiinflamatoria. Excelente en la tradición herbolaria para llagas, hongos y picaduras.',
    image: 'assets/Chichipince.svg',
    alt: 'Ilustración botánica de Chichipince con ramillete de flores tubulares rojo coral',
    risk: false,
  },
  {
    id: 'chichicaztli',
    name: 'Chichicaztli',
    commonName: 'Ortiga mesoamericana',
    scientificName: 'Urtica spp.',
    category: 'traumatismos',
    role: 'Estimulante circulatorio tópico',
    properties:
      'Aplicada en cataplasmas controladas reactiva la circulación periférica y alivia dolores articulares.',
    image: 'assets/Chichicaztli.svg',
    alt: 'Ilustración botánica de Chichicaztli con hojas aserradas verde salvia y finos tricomas',
    risk: false,
  },

  // 3. Sistema Respiratorio y Purificación
  {
    id: 'tzompotonic',
    name: 'Tzompotonic',
    commonName: 'Gordolobo',
    scientificName: 'Pseudognaphalium obtusifolium',
    category: 'respiratorio',
    role: 'Purificador sistémico y respiratorio',
    properties:
      'Limpia el organismo, calma la tos y despeja bloqueos respiratorios mediante infusiones o inhalaciones.',
    image: 'assets/Tzompotonic.png',
    alt: 'Ilustración botánica de Tzompotonic con ramillete de flores crema esponjosas y hojas salvia',
    risk: false,
  },
  {
    id: 'copalli',
    name: 'Copalli',
    commonName: 'Copal',
    scientificName: 'Bursera spp.',
    category: 'respiratorio',
    role: 'Purificador aromático y antimicrobiano',
    properties:
      'Resina aromática empleada en sahumerios o bálsamos para despejar vías aéreas y aliviar congestión.',
    image: 'assets/Copalli.svg',
    alt: 'Ilustración botánica de Copalli mostrando rama leñosa con gotas de resina ámbar',
    risk: false,
  },
  {
    id: 'toloache',
    name: 'Toloache / Toloatzin',
    commonName: 'Toloache',
    scientificName: 'Datura stramonium',
    category: 'respiratorio',
    role: 'Potenciador de riesgo (requiere estabilizador)',
    properties:
      'Analgésico potente en tradición externa controlada; tóxica en exceso. Combinarla con Cempoalxóchitl estabiliza su efecto en el juego.',
    image: 'assets/Toloache.svg',
    alt: 'Ilustración botánica de Toloache con flor en forma de trompeta blanco marfil y matices ciruela',
    risk: true,
  },

  // 4. Sistema Digestivo, Parásitos y Fiebre
  {
    id: 'iztauhyatl',
    name: 'Iztauhyatl',
    commonName: 'Estafiate',
    scientificName: 'Artemisia ludoviciana',
    category: 'digestivo',
    role: 'Tónico amargo digestivo y antiparasitario',
    properties:
      'Alivia cólicos, náuseas, digestión pesada ("empacho") y fiebres intermitentes.',
    image: 'assets/Iztauhyatl.svg',
    alt: 'Ilustración botánica de Iztauhyatl con hojas divididas verde salvia plateado',
    risk: false,
  },
  {
    id: 'epazotl',
    name: 'Epazotl',
    commonName: 'Epazote',
    scientificName: 'Dysphania ambrosioides',
    category: 'digestivo',
    role: 'Purgante y desparasitante (dosis cuidada)',
    properties:
      'Limpia el tracto intestinal y reduce espasmos estomacales. En dosis altas puede resultar irritante.',
    image: 'assets/Epazotl.svg',
    alt: 'Ilustración botánica de Epazotl con hojas dentadas verde oliva y espigas diminutas',
    risk: true,
  },
  {
    id: 'tlalchichinole',
    name: 'Tlalchichinole',
    commonName: 'Hierba del cáncer',
    scientificName: 'Kohleria deppeana',
    category: 'digestivo',
    role: 'Astringente y protector gástrico',
    properties:
      'Desinflama y cicatriza mucosas internas; útil contra irritaciones gástricas e infecciones digestivas.',
    image: 'assets/Tlalchichinole.svg',
    alt: 'Ilustración botánica de Tlalchichinole con flores tubulares rojo terracota aterciopeladas',
    risk: false,
  },

  // 5. Sistema Nervioso, Corazón y Vitalidad
  {
    id: 'yoloxochitl',
    name: 'Yoloxóchitl',
    commonName: 'Flor de corazón',
    scientificName: 'Magnolia mexicana',
    category: 'nervioso',
    role: 'Tónico cardíaco y calmante',
    properties:
      'Regula el ritmo cardíaco, alivia palpitaciones por agotamiento y estabiliza el ánimo.',
    image: 'assets/Yoloxochitl.svg',
    alt: 'Ilustración botánica de Yoloxóchitl con pétalos gruesos color crema en forma de corazón',
    risk: false,
  },
  {
    id: 'cacahuatl',
    name: 'Cacahuatl',
    commonName: 'Cacao',
    scientificName: 'Theobroma cacao',
    category: 'nervioso',
    role: 'Vigorizante y potenciador de absorción',
    properties:
      'Estimulante suave del sistema nervioso y circulatorio; restaura la vitalidad y mejora la asimilación de otras hierbas.',
    image: 'assets/Cacahuatl.svg',
    alt: 'Ilustración botánica de Cacahuatl con mazorca abierta mostrando granos de cacao',
    risk: false,
  },
  {
    id: 'tlilxochitl',
    name: 'Tlilxóchitl',
    commonName: 'Vainilla',
    scientificName: 'Vanilla planifolia',
    category: 'nervioso',
    role: 'Armonizador y tónico mental',
    properties:
      'Reduce la fatiga nerviosa, suaviza el sabor de brebajes amargos como el Iztauhyatl y aporta calma.',
    image: 'assets/Tlilxochitl.svg',
    alt: 'Ilustración botánica de Tlilxóchitl con orquídea amarillo crema y vainas oscuras',
    risk: false,
  },
  {
    id: 'coanenepilli',
    name: 'Coanenepilli',
    commonName: 'Pasiflora nativa / Contrahierba',
    scientificName: 'Passiflora spp.',
    category: 'nervioso',
    role: 'Sedante y antídoto leve',
    properties:
      'Combate el insomnio, los espasmos nerviosos y el estado de choque ("susto").',
    image: 'assets/Coanenepilli.svg',
    alt: 'Ilustración botánica de Coanenepilli con flor de corona radial azul añil y ciruela',
    risk: false,
  },
];

const SYNERGIES = [
  {
    id: 'cataplasma-curativa',
    name: 'Cataplasma Curativa',
    ingredients: ['acahual', 'metl', 'tepezcohuite'],
    type: 'Guía Base',
    isFictional: false,
    description:
      'El aguamiel y la fibra del Metl aglutinan el poder reparador del Acahual y el Tepezcohuite para cerrar heridas y desinflamar golpes con rapidez.',
  },
  {
    id: 'unguento-refrescante',
    name: 'Ungüento Refrescante',
    ingredients: ['chichipince', 'nopalli'],
    type: 'Guía Base',
    isFictional: false,
    description:
      'Los mucílagos hidratantes del Nopalli enfrían la piel mientras el Chichipince desinfecta y protege lesiones dérmicas.',
  },
  {
    id: 'infusion-purificadora',
    name: 'Infusión Purificadora',
    ingredients: ['cempoalxochitl', 'tzompotonic'],
    type: 'Guía Base',
    isFictional: false,
    description:
      'El Cempoalxóchitl estabiliza la fórmula y potencia la limpieza respiratoria del Tzompotonic sin irritar la garganta.',
  },
  {
    id: 'brebaje-vigorizante',
    name: 'Brebaje Vigorizante',
    ingredients: ['cacahuatl', 'chian', 'tlilxochitl'],
    type: 'Guía Base',
    isFictional: false,
    description:
      'Bebida tibia y espesa: el Cacahuatl aporta vigor, la Chían hidrata y la Vainilla (Tlilxóchitl) armoniza el ánimo y la absorción.',
  },
  {
    id: 'formula-dosis-controlada',
    name: 'Fórmula de Dosis Controlada',
    ingredients: ['cempoalxochitl', 'toloache'],
    type: 'Guía Base',
    isFictional: false,
    description:
      'En la mecánica de la boticaria, el Cempoalxóchitl actúa como catalizador seguro para contener el riesgo del Toloache.',
  },
  {
    id: 'sahumerio-despejante',
    name: 'Sahumerio Despejante',
    ingredients: ['copalli', 'tzompotonic'],
    type: 'Sinergia Ficticia',
    isFictional: true,
    description:
      'Combinación aromática lúdica donde la resina de Copalli se une al Tzompotonic para despejar el ambiente y el aliento.',
  },
  {
    id: 'tonico-estomacal-suave',
    name: 'Tónico Estomacal Suave',
    ingredients: ['iztauhyatl', 'tlilxochitl'],
    type: 'Sinergia Ficticia',
    isFictional: true,
    description:
      'Fórmula lúdica inspirada en la herbolaria: la Vainilla suaviza el intenso amargor del Estafiate para hacerlo más amable.',
  },
  {
    id: 'elixir-antiparasitario',
    name: 'Elixir Antiparasitario',
    ingredients: ['chian', 'epazotl'],
    type: 'Sinergia Ficticia',
    isFictional: true,
    description:
      'Receta lúdica del taller: el mucílago de la Chían recubre las paredes digestivas para moderar la fuerza del Epazotl.',
  },
  {
    id: 'balsamo-circulatorio',
    name: 'Bálsamo Circulatorio',
    ingredients: ['chichicaztli', 'metl'],
    type: 'Sinergia Ficticia',
    isFictional: true,
    description:
      'Preparado tópico ficticio donde la savia del Metl envuelve a la ortiga (Chichicaztli) para reactivar la circulación sin ardor.',
  },
  {
    id: 'infusion-corazon-sereno',
    name: 'Infusión del Corazón Sereno',
    ingredients: ['coanenepilli', 'yoloxochitl'],
    type: 'Sinergia Ficticia',
    isFictional: true,
    description:
      'Sinergia lúdica calmante que une la Flor de Corazón con la Pasiflora nativa para devolver sosiego tras el susto.',
  },
  {
    id: 'protector-gastrico-mucosa',
    name: 'Protector Gástrico de Mucosa',
    ingredients: ['nopalli', 'tlalchichinole'],
    type: 'Sinergia Ficticia',
    isFictional: true,
    description:
      'Preparado ficticio refrescante que combina el gel de Nopalli con el efecto astringente del Tlalchichinole.',
  },
];

const STORAGE_KEY = 'xochitlalli_discovered_synergies_v1';

// Estado del minijuego
const state = {
  selectedIds: [],
  discoveredIds: loadDiscoveredSynergies(),
};

function loadDiscoveredSynergies() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveDiscoveredSynergies() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.discoveredIds));
  } catch {
    // Silencioso si localStorage no está disponible
  }
}

function getPlantById(id) {
  return PLANTS.find((plant) => plant.id === id);
}

/* ==========================================================================
   1. Menú Hamburguesa, Smooth Scroll y Scroll Spy
   ========================================================================== */

function initNavigation() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
      navMenu.classList.toggle('nav-open');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('nav-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú');
      });
    });
  }

  // Scroll Spy con IntersectionObserver
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.remove('active');
              if (link.getAttribute('href') === `#${entry.target.id}`) {
                link.classList.add('active');
              }
            });
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* ==========================================================================
   2. Herbario Digital y Filtros
   ========================================================================== */

function renderHerbario(category = 'all') {
  const grid = document.getElementById('herbario-grid');
  if (!grid) return;

  const filtered =
    category === 'all' ? PLANTS : PLANTS.filter((p) => p.category === category);

  grid.innerHTML = '';

  filtered.forEach((plant) => {
    const card = document.createElement('article');
    card.className = 'card plant-card';

    const pillClass = plant.risk ? 'category-pill is-risk' : 'category-pill';

    card.innerHTML = `
      <figure class="plant-figure">
        <div class="plant-img-wrap">
          <img
            src="${plant.image}"
            alt="${plant.alt}"
            loading="lazy"
            width="210"
            height="210"
          />
        </div>
        <figcaption>
          <h3 class="plant-name">${plant.name}</h3>
          <p class="plant-scientific">${plant.commonName} · <em>${plant.scientificName}</em></p>
        </figcaption>
      </figure>
      <div class="plant-meta">
        <span class="${pillClass}">${CATEGORY_LABELS[plant.category]}</span>
        <p class="plant-role">${plant.role}</p>
        <p>${plant.properties}</p>
      </div>
      <button type="button" class="add-to-mortar-btn" data-plant-id="${plant.id}">
        + Añadir al molcajete
      </button>
    `;

    grid.appendChild(card);
  });
}

function initHerbario() {
  renderHerbario('all');

  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      renderHerbario(btn.dataset.category || 'all');
    });
  });

  // Delegación para el botón "+ Añadir al molcajete"
  const herbarioGrid = document.getElementById('herbario-grid');
  if (herbarioGrid) {
    herbarioGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('.add-to-mortar-btn');
      if (!btn) return;
      const plantId = btn.dataset.plantId;
      addPlantToMortar(plantId);
      const molcajeteSection = document.getElementById('molcajete');
      if (molcajeteSection) {
        molcajeteSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
}

/* ==========================================================================
   3. Minijuego del Molcajete (Destellos, Descarte y Códice)
   ========================================================================== */

function initMortarGame() {
  renderIngredientShelf();
  updateMortarUI();
  renderCodice();

  const dropzone = document.getElementById('mortar-dropzone');
  const grindBtn = document.getElementById('btn-grind');
  const clearBtn = document.getElementById('btn-clear-mortar');

  if (dropzone) {
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('drag-over');
    });

    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('drag-over');
    });

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('drag-over');
      const plantId = e.dataTransfer?.getData('text/plain');
      if (plantId) {
        addPlantToMortar(plantId);
      }
    });
  }

  if (grindBtn) {
    grindBtn.addEventListener('click', handleGrind);
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.selectedIds = [];
      hideRemedyCard();
      setMortarFeedback('Molcajete vacío. Elige nuevas plantas del estante.', 'neutral');
      updateMortarUI();
    });
  }
}

function renderIngredientShelf() {
  const shelf = document.getElementById('ingredient-shelf');
  if (!shelf) return;

  shelf.innerHTML = '';

  PLANTS.forEach((plant) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'shelf-item';
    btn.dataset.plantId = plant.id;
    btn.draggable = true;
    btn.setAttribute('aria-label', `Añadir ${plant.name} (${plant.commonName}) al molcajete`);

    btn.innerHTML = `
      <img src="${plant.image}" alt="" aria-hidden="true" width="52" height="52" loading="lazy" />
      <span>${plant.name}</span>
    `;

    btn.addEventListener('click', () => togglePlantInMortar(plant.id));
    btn.addEventListener('dragstart', (e) => {
      e.dataTransfer?.setData('text/plain', plant.id);
    });

    shelf.appendChild(btn);
  });
}

function addPlantToMortar(plantId) {
  if (!getPlantById(plantId)) return;

  if (state.selectedIds.includes(plantId)) {
    setMortarFeedback(
      `${getPlantById(plantId).name} ya está dentro del molcajete.`,
      'neutral'
    );
    return;
  }

  if (state.selectedIds.length >= 3) {
    setMortarFeedback(
      'El molcajete está lleno (máximo 3 plantas). Retira una o muele la mezcla actual.',
      'error'
    );
    return;
  }

  state.selectedIds.push(plantId);
  hideRemedyCard();
  updateMortarUI();
  setMortarFeedback(
    `Agregaste ${getPlantById(plantId).name}. ${
      state.selectedIds.length >= 2
        ? 'Ya puedes pulsar "Moler y Combinar".'
        : 'Agrega al menos una planta más.'
    }`,
    'neutral'
  );
}

function togglePlantInMortar(plantId) {
  if (state.selectedIds.includes(plantId)) {
    state.selectedIds = state.selectedIds.filter((id) => id !== plantId);
    updateMortarUI();
    setMortarFeedback(`Retiraste ${getPlantById(plantId).name} del molcajete.`, 'neutral');
  } else {
    addPlantToMortar(plantId);
  }
}

function updateMortarUI() {
  // Actualizar estante
  document.querySelectorAll('.shelf-item').forEach((item) => {
    const isSelected = state.selectedIds.includes(item.dataset.plantId);
    item.classList.toggle('selected', isSelected);
    item.setAttribute('aria-pressed', String(isSelected));
  });

  // Actualizar las 3 ranuras
  const slots = document.querySelectorAll('.mortar-slot');
  slots.forEach((slot, index) => {
    const plantId = state.selectedIds[index];
    const plant = plantId ? getPlantById(plantId) : null;

    if (plant) {
      slot.classList.add('filled');
      slot.innerHTML = `
        <img src="${plant.image}" alt="" aria-hidden="true" width="36" height="36" />
        <span>${plant.name}</span>
      `;
      slot.title = `Clic para quitar ${plant.name}`;
      slot.onclick = () => togglePlantInMortar(plant.id);
    } else {
      slot.classList.remove('filled');
      slot.textContent = `Ranura ${index + 1}`;
      slot.removeAttribute('title');
      slot.onclick = null;
    }
  });

  const grindBtn = document.getElementById('btn-grind');
  const clearBtn = document.getElementById('btn-clear-mortar');
  if (grindBtn) grindBtn.disabled = state.selectedIds.length < 2;
  if (clearBtn) clearBtn.disabled = state.selectedIds.length === 0;
}

function findMatchingSynergy(selectedIds) {
  const normalizedKey = [...selectedIds].sort().join('+');
  return SYNERGIES.find(
    (synergy) => [...synergy.ingredients].sort().join('+') === normalizedKey
  );
}

function handleGrind() {
  if (state.selectedIds.length < 2) return;

  const stage = document.getElementById('mortar-dropzone');
  const match = findMatchingSynergy(state.selectedIds);

  if (stage) {
    stage.classList.remove('is-grinding', 'is-discarding');
    void stage.offsetWidth;
    stage.classList.add('is-grinding');
  }

  setTimeout(() => {
    if (stage) stage.classList.remove('is-grinding');

    if (match) {
      triggerSparkles();
      const isNew = !state.discoveredIds.includes(match.id);
      if (isNew) {
        state.discoveredIds.push(match.id);
        saveDiscoveredSynergies();
        renderCodice();
      }
      showRemedyCard(match, isNew);
      setMortarFeedback(
        `¡Sinergia lograda! Preparaste "${match.name}".`,
        'success'
      );
    } else {
      triggerDiscardAnimation();
      hideRemedyCard();
      const names = state.selectedIds.map((id) => getPlantById(id)?.name).join(' + ');
      setMortarFeedback(
        `La mezcla (${names}) no generó una sinergia estable y fue descartada. Consulta la Guía de Sinergias e inténtalo de nuevo.`,
        'error'
      );
      state.selectedIds = [];
      updateMortarUI();
    }
  }, 420);
}

function triggerSparkles() {
  const layer = document.getElementById('sparkle-layer');
  if (!layer) return;

  layer.innerHTML = '';
  const vectors = [
    { tx: '-90px', ty: '-85px', star: false },
    { tx: '95px', ty: '-80px', star: true },
    { tx: '-115px', ty: '15px', star: true },
    { tx: '110px', ty: '20px', star: false },
    { tx: '-55px', ty: '-120px', star: true },
    { tx: '50px', ty: '-115px', star: false },
    { tx: '0px', ty: '-130px', star: true },
    { tx: '-70px', ty: '65px', star: false },
    { tx: '75px', ty: '60px', star: true },
  ];

  vectors.forEach((vec) => {
    const p = document.createElement('span');
    p.className = vec.star ? 'sparkle-particle is-star' : 'sparkle-particle';
    p.style.setProperty('--tx', vec.tx);
    p.style.setProperty('--ty', vec.ty);
    layer.appendChild(p);
  });

  setTimeout(() => {
    layer.innerHTML = '';
  }, 950);
}

function triggerDiscardAnimation() {
  const stage = document.getElementById('mortar-dropzone');
  const discardLayer = document.getElementById('discard-layer');

  if (stage) {
    stage.classList.add('is-discarding');
    setTimeout(() => stage.classList.remove('is-discarding'), 520);
  }

  if (discardLayer) {
    discardLayer.innerHTML = '<span class="discard-puff"></span>';
    setTimeout(() => {
      discardLayer.innerHTML = '';
    }, 750);
  }
}

function showRemedyCard(synergy, isNew) {
  const card = document.getElementById('remedy-card') || document.getElementById('remedy-result');
  if (!card) return;

  const ingredientNames = synergy.ingredients
    .map((id) => getPlantById(id)?.name || id)
    .join(' + ');

  const badgeClass = synergy.isFictional ? 'remedy-badge is-fiction' : 'remedy-badge';
  const newTag = isNew ? ' · ¡Nuevo descubrimiento!' : '';

  card.classList.remove('hidden');
  card.innerHTML = `
    <div class="remedy-header">
      <h4>✨ ${synergy.name}</h4>
      <span class="${badgeClass}">${synergy.type}${newTag}</span>
    </div>
    <p class="remedy-ingredients"><strong>Ingredientes:</strong> ${ingredientNames}</p>
    <p>${synergy.description}</p>
    <p class="remedy-disclaimer">
      Aviso: Preparado ilustrativo/lúdico de la boticaria. No usar ni consumir en la vida real.
    </p>
  `;
}

function hideRemedyCard() {
  const card = document.getElementById('remedy-result');
  if (card) {
    card.classList.add('hidden');
    card.innerHTML = '';
  }
}

function setMortarFeedback(message, type) {
  const feedback = document.getElementById('mortar-feedback');
  if (!feedback) return;
  feedback.textContent = message;
  feedback.classList.remove('is-error', 'is-success');
  if (type === 'error') feedback.classList.add('is-error');
  if (type === 'success') feedback.classList.add('is-success');
}

function renderCodice() {
  const grid = document.getElementById('codice-grid');
  const counter = document.getElementById('codice-progress');
  if (!grid) return;

  if (counter) {
    counter.textContent = `${state.discoveredIds.length} / ${SYNERGIES.length} descubiertos`;
  }

  grid.innerHTML = '';

  SYNERGIES.forEach((synergy) => {
    const unlocked = state.discoveredIds.includes(synergy.id);
    const entry = document.createElement('article');
    entry.className = unlocked ? 'codice-entry' : 'codice-entry is-locked';

    if (unlocked) {
      const names = synergy.ingredients
        .map((id) => getPlantById(id)?.name || id)
        .join(' + ');
      entry.innerHTML = `
        <h4>${synergy.name}</h4>
        <p><strong>${synergy.type}:</strong> ${names}</p>
        <p>${synergy.description}</p>
      `;
    } else {
      entry.innerHTML = `
        <h4>Preparado por descubrir</h4>
        <p>Combina ${synergy.ingredients.length} plantas en el molcajete para desbloquear (${synergy.type}).</p>
      `;
    }

    grid.appendChild(entry);
  });
}

/* ==========================================================================
   4. Validación Accesible del Formulario de Contacto
   ========================================================================== */

function initContactForm() {
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const formStatus = document.getElementById('form-status');

  if (!form || !nameInput || !emailInput || !messageInput) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearFormErrors();
    if (formStatus) formStatus.textContent = '';

    let isValid = true;

    if (nameInput.value.trim().length < 2) {
      showFieldError(nameInput, 'El nombre debe tener al menos 2 caracteres.');
      isValid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
      showFieldError(emailInput, 'Ingresa un correo electrónico válido.');
      isValid = false;
    }

    if (messageInput.value.trim().length < 10) {
      showFieldError(messageInput, 'El mensaje debe tener al menos 10 caracteres.');
      isValid = false;
    }

    if (isValid) {
      if (formStatus) {
        formStatus.textContent =
          '¡Gracias! Tu nota fue recibida simbólicamente en la boticaria (sitio estático sin servidor).';
      }
      form.reset();
    }
  });
}

function showFieldError(input, message) {
  const errorSpan = document.createElement('span');
  errorSpan.className = 'error-message';
  errorSpan.setAttribute('role', 'alert');
  errorSpan.textContent = message;
  input.parentElement?.appendChild(errorSpan);
  input.classList.add('input-error');
  input.setAttribute('aria-invalid', 'true');
}

function clearFormErrors() {
  document.querySelectorAll('.error-message').forEach((el) => el.remove());
  document.querySelectorAll('.input-error').forEach((el) => {
    el.classList.remove('input-error');
    el.removeAttribute('aria-invalid');
  });
}

/* ==========================================================================
   Inicialización
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initHerbario();
  initMortarGame();
  initContactForm();
});
