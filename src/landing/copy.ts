import type { Lang } from '../i18n'
import type { TopicId } from '../presets'

/** Landing page texts. The playground's own texts stay in src/i18n; scenario names and descriptions come from the presets. */
export const COPY = {
  es: {
    title: 'Nodarium: simulador de arquitecturas de software en el navegador',
    skip: 'Saltar al contenido',
    menu: 'Menú',
    nav: { label: 'Secciones', demo: 'Demo', steps: 'Pasos', components: 'Componentes', scenarios: 'Escenarios', faq: 'Preguntas' },
    open: 'Probá el simulador',
    hero: {
      pill: ['Gratis y sin registro', 'Código abierto'],
      h1: 'Entendé arquitecturas de software viéndolas funcionar',
      lead: 'Armá un sistema con 11 componentes, dale Play y mirá dónde se encola, se satura o falla cada request.',
      second: 'Ver la demo',
      alt: 'El simulador con el escenario Load Balancer: dos clientes, un balanceador, tres servidores y una base de datos, con requests en los cables',
    },
    demo: {
      h2: 'El simulador real, con un escenario cargado',
      text: 'Elegí un escenario arriba, hacé click en un nodo y cambiá sus valores en el inspector. La guía de la derecha explica cada paso.',
      textMobile: 'Elegí un escenario y arrastrá el canvas para recorrerlo. En una pantalla más grande también podés editarlo.',
      more: 'Abrir el simulador completo',
      label: 'Demo del simulador',
      preset: 'Escenario',
      openHere: 'Seguir en el simulador ↗',
      openHereTitle: 'Abre este mismo grafo en el simulador',
      speed: 'Velocidad',
    },
    steps: {
      h2: 'Cómo funciona el simulador',
      items: [
        {
          title: 'Dibujá la arquitectura',
          text: 'Arrastrá clientes, servicios, colas y bases de datos al canvas, y uní cada salida con el componente que la recibe.',
          alt: 'Un sistema armado en el canvas, sin tráfico todavía',
        },
        {
          title: 'Ajustá la arquitectura',
          text: 'En el inspector cambiás la capacidad, el tiempo de proceso o la tasa, o apagás un servicio para ver quién lo nota.',
          alt: 'Un servidor abierto en el inspector, con sus contadores y el botón para apagarlo',
        },
        {
          title: 'Corré el simulador',
          text: 'Dale Play: los requests son círculos, los mensajes de una cola cuadrados y los eventos rombos. Las respuestas vuelven pintadas según su código HTTP.',
          alt: 'El mismo sistema corriendo, con requests en los cables y las métricas abajo',
        },
      ],
    },
    components: {
      h2: 'Las piezas de una arquitectura de software.',
      run: 'Cada una con su inspector.',
    },
    scenarios: {
      h2: 'Arquitecturas para estudiar, una por idea.',
      run: 'Cada uno trae una guía que lo explica paso a paso.',
      tabs: {
        scaling: 'Repartir la carga',
        sessions: 'Guardar la sesión',
        async: 'Encolar el trabajo',
        integration: 'Integrar servicios',
        edge: 'Rutear en el borde',
        cache: 'Cachear lecturas',
      } satisfies Record<TopicId, string>,
      inTopic: 'En este tema:',
      openScenario: 'Abrir este escenario',
      figures: [
        { value: '12', label: 'escenarios con su guía' },
        { value: '6', label: 'temas, de escalado a cache' },
      ],
      alt: 'El escenario {name} corriendo en el simulador',
    },
    text: {
      h2: 'La arquitectura como texto',
      lead: 'El grafo entero en un formato parecido a PlantUML. Editalo, aplicalo en un solo paso de deshacer y guardalo como archivo .arch.',
      dsl: 'Servicios, workers y suscriptores aceptan un DSL corto: a quién llaman, en qué orden, qué publican y con qué código responden.',
      spec: 'Leer el formato',
      graphLabel: 'El escenario de orquestación escrito como texto: los componentes, el comportamiento de Órdenes en el DSL y los cables',
    },
    faq: {
      h2: 'Preguntas',
      lead: 'Lo que suelen preguntar antes de abrirlo.',
      items: [
        { q: '¿Nodarium cuesta algo?', a: 'No. Es gratis, sin registro, y el código está en GitHub.' },
        { q: '¿Dónde se guarda mi arquitectura?', a: 'En tu navegador. El link para compartir lleva el grafo en la URL.' },
        { q: '¿Hay que instalar el simulador?', a: 'No. Corre en el navegador; en el celular se mira pero no se edita.' },
        { q: '¿El simulador modela una red real?', a: 'No. Modela capacidad, colas, reintentos y caídas, no la latencia de una red.' },
        { q: '¿El simulador está en inglés?', a: 'Sí. El selector ES y EN cambia el idioma de la página y del simulador.' },
      ],
    },
    close: {
      h2: 'Empezá por un escenario guiado',
      lead: '12 escenarios explican paso a paso el balanceo, las sesiones, las colas y la cache. O arrancá con el canvas vacío.',
    },
    footer: {
      lede: 'Un simulador de arquitecturas de software que corre en el navegador.',
      product: 'Producto',
      project: 'Proyecto',
      repo: 'Código en GitHub',
      spec: 'Formato del grafo',
      license: 'Código abierto',
    },
  },
  en: {
    title: 'Nodarium: software architecture simulator in your browser',
    skip: 'Skip to content',
    menu: 'Menu',
    nav: { label: 'Sections', demo: 'Demo', steps: 'Steps', components: 'Components', scenarios: 'Scenarios', faq: 'Questions' },
    open: 'Try the simulator',
    hero: {
      pill: ['Free, no sign-up', 'Open source'],
      h1: 'Understand software architectures by watching them run',
      lead: 'Build a system from 11 components, press Play and see where each request queues, saturates or fails.',
      second: 'See the demo',
      alt: 'The simulator running the Load Balancer scenario: two clients, a balancer, three servers and a database, with requests on the wires',
    },
    demo: {
      h2: 'The real simulator, with a scenario loaded',
      text: 'Pick a scenario above, click a node and change its values in the inspector. The guide on the right explains each step.',
      textMobile: 'Pick a scenario and drag the canvas to look around. On a larger screen you can edit it too.',
      more: 'Open the full simulator',
      label: 'Simulator demo',
      preset: 'Scenario',
      openHere: 'Continue in the simulator ↗',
      openHereTitle: 'Opens this same graph in the simulator',
      speed: 'Speed',
    },
    steps: {
      h2: 'How the simulator works',
      items: [
        {
          title: 'Draw the architecture',
          text: 'Drag clients, services, queues and databases onto the canvas, and wire each output to the component that receives it.',
          alt: 'A system built on the canvas, with no traffic yet',
        },
        {
          title: 'Tune the architecture',
          text: 'In the inspector you change the capacity, the processing time or the rate, or turn a service off to see who notices.',
          alt: 'A server open in the inspector, with its counters and the button that turns it off',
        },
        {
          title: 'Run the simulator',
          text: 'Press Play: requests are circles, queue messages are squares and events are diamonds. Responses ride back colored by their HTTP status.',
          alt: 'The same system running, with requests on the wires and the metrics below',
        },
      ],
    },
    components: {
      h2: 'The pieces of a software architecture.',
      run: 'Each one with its inspector.',
    },
    scenarios: {
      h2: 'Architectures to study, one per idea.',
      run: 'Each one comes with a guide that explains it step by step.',
      tabs: {
        scaling: 'Spread the load',
        sessions: 'Keep the session',
        async: 'Queue the work',
        integration: 'Integrate services',
        edge: 'Route at the edge',
        cache: 'Cache the reads',
      } satisfies Record<TopicId, string>,
      inTopic: 'In this topic:',
      openScenario: 'Open this scenario',
      figures: [
        { value: '12', label: 'scenarios with their guide' },
        { value: '6', label: 'topics, from scaling to cache' },
      ],
      alt: 'The {name} scenario running in the simulator',
    },
    text: {
      h2: 'Architecture as text',
      lead: 'The whole graph in a PlantUML-like format. Edit it, apply it in a single undo step and save it as an .arch file.',
      dsl: 'Services, workers and subscribers take a short DSL: whom they call, in what order, what they publish and which code they reply with.',
      spec: 'Read the format',
      graphLabel: 'The orchestration scenario written as text: the components, the Orders behavior in the DSL and the wires',
    },
    faq: {
      h2: 'Questions',
      lead: 'What people tend to ask before they open it.',
      items: [
        { q: 'Does Nodarium cost anything?', a: 'No. It is free, with no sign-up, and the code is on GitHub.' },
        { q: 'Where is my architecture stored?', a: 'In your browser. The share link carries the graph in the URL.' },
        { q: 'Do I need to install the simulator?', a: 'No. It runs in the browser; on a phone you can watch but not edit.' },
        { q: 'Does the simulator model a real network?', a: 'No. It models capacity, queues, retries and outages, not network latency.' },
        { q: 'Is the simulator in Spanish too?', a: 'Yes. The ES and EN switch changes the language of this page and the simulator.' },
      ],
    },
    close: {
      h2: 'Start with a guided scenario',
      lead: '12 scenarios explain load balancing, sessions, queues and caching step by step. Or start from an empty canvas.',
    },
    footer: {
      lede: 'A software architecture simulator that runs in your browser.',
      product: 'Product',
      project: 'Project',
      repo: 'Code on GitHub',
      spec: 'Graph format',
      license: 'Open source',
    },
  },
} as const satisfies Record<Lang, unknown>

export type Copy = (typeof COPY)[Lang]
