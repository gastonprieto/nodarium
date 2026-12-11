# Rediseño de la landing

Plan para rehacer `src/landing/` con el proceso de la skill `design-taste-frontend` (tasteskill 2.5). Es un plan: no cambia código. El playground (`/play`) queda como está.

## 1. Objetivo

La landing tiene que decir en la primera pantalla qué es Nodarium (un simulador de arquitecturas de software que corre en el navegador), mostrar el producto real en cada pantalla y verse hecha para este producto, no armada con una plantilla.

### Qué resuelve de la revisión

La revisión con los chequeos de la skill (diciembre de 2026) dio 173 FAIL y 48 WARN en `consistency`. Los seis arreglos puntuales (contraste, etiquetas de los `<select>`, tamaño táctil, demo en el celular, h1, guiones largos) van en otra branch. El rediseño ataca lo que no se arregla con un parche:

| Hallazgo | Cómo lo resuelve el rediseño |
|---|---|
| `hero-screen`, `section-height`, `one-section` (unos 50 FAIL) | Cada sección mide una o dos pantallas exactas a 1440x900; el hero, exactamente una. |
| `container-edges`, `row-lines`, `off-grid` (unos 40 FAIL) | Un solo contenedor `.wrap` en el nav, cada sección y el footer, con márgenes iguales (80px a 1440). |
| `no-visual`, `card-visual` | Cada sección lleva una imagen real: la UI del simulador, un diagrama, íconos o código. |
| `copy-headline` | El h1 nombra la categoría: simulador de arquitecturas de software. |
| `heading-scale`, `text-contrast` | Una escala tipográfica del sistema; texto corrido en la tinta (7:1 o más), gris solo para etiquetas. |
| `moment-none`, `share-meta`, `skip-link` | Dos momentos dealeados, `og:image`, skip link. |
| Violeta en el h1 y los botones | La paleta dealeada no tiene violeta (la skill lo prohíbe en el diseño propio). |

## 2. El deal

Los dealers de la skill se corrieron desde un directorio temporal, no desde el repo, así que no quedó `.taste-skill/` ni el gate armado acá. Al implementar hay que volver a correrlos desde el repo (sección 8); con otro historial pueden salir otras cartas, y en ese caso manda lo que salga.

**Línea 1:** software (page type `software`, site-kind `software`).

**Línea 2:** hero `centred` · paleta `graphite-safety-orange` · tipografía `reddit` · radio `sharp` · nav `nav-split` (salió `nav-cards`, que pide fotos; se volvió a dealear entre `nav-split` y `nav-centre`) · footer `footer-dark` · close `close-word` · ritmo `space` · botones `tonal` · marca: el logo propio de Nodarium (reemplaza a la marca dealeada, `initial`) · ground `sage` · efecto `grain-gradient` en el hero · momentos `line-carries-colour` y `counter-rolls`.

### Hero: `centred`

Texto centrado en el eje de la página (máximo 880px, h1 de 16ch como mucho), dos botones y debajo un marco de 1280px que baja hasta el pie del hero y se desvanece en su último 18%. A 1440x900 el marco muestra sus primeros 335px. Adentro va el canvas del simulador corriendo el escenario Load Balancer: los paquetes circulando son el loop del hero. A 390x844 el hero sigue siendo una pantalla y el marco mide unos 342x313.

Errores que la skill marca para este hero: un fragmento suelto flotando en el marco, un tercer botón, un marco más ancho que el contenedor, UI oscura sobre un fondo oscuro, y un hero más alto que una pantalla.

### Paleta: `graphite-safety-orange`

```
bg #18191b · surface #222427 · ink #eff0f1 · muted #9c9ea3 · accent #ff4a1f
inverso: bg #eff0f1 · surface #dedfe0 · ink #18191b · muted #5b5c5e
```

Por qué le va: el grafito es el fondo de un IDE o una terminal, donde trabaja quien diseña sistemas, y el naranja de seguridad es el color de una alarma de carga, que es justo lo que Nodarium enseña a ver (colas que crecen, servidores que saturan). Hay un roce: el 5xx del simulador es rojo (`#f87171`) y el acento es naranja rojizo. Ver la decisión abierta 1.

### Tipografía: `reddit`

Reddit Sans para títulos y texto, JetBrains Mono para código y etiquetas (ya se usa hoy). Títulos en peso 500, tracking −3% (−4% en el h1), en minúscula de oración. Reemplaza a Inter.

### Partes dealeadas

| Parte | Carta | Qué es |
|---|---|---|
| Nav | `nav-split` | Barra fija y opaca: los links a la izquierda, el nombre al centro, ES/EN y el botón principal a la derecha. |
| Close | `close-word` | El h2 y el botón, y debajo la palabra Nodarium a todo el ancho del `.wrap`. |
| Footer | `footer-dark` | Fila de links sobre el fondo oscuro: GitHub, la licencia, el idioma. |
| Ritmo | `space` | Un solo fondo; las secciones se separan por espacio. La única excepción es la sección del momento `line-carries-colour`, que entra al fondo inverso. |
| Botones | `tonal` | Relleno tenue del acento, sin borde fuerte. |

### El efecto y los momentos (los tres "beats")

| Beat | Dónde | Qué hace |
|---|---|---|
| Efecto `grain-gradient` | Fondo del hero | Un degradé con grano, dibujado una vez y quieto. Tiene que ser lo bastante claro para que el marco oscuro del simulador se despegue. |
| `line-carries-colour` | `#componentes` | La sección pasa al fondo claro; adentro, un panel con el fondo viejo se despeja con una línea naranja de un píxel que sube desde el pie. Cada bloque aparece entero cuando la línea ya pasó. |
| `counter-rolls` | `#cifras` | Tres cifras reales ruedan una vez como un odómetro al entrar en pantalla: 12 escenarios, 6 temas, 11 componentes. Antes y después muestran el número real, nunca ceros. |

En el celular y con `prefers-reduced-motion` los momentos quedan quietos: la sección en su fondo sin línea, las cifras fijas. Los beats nunca quedan en secciones vecinas y el último tercio de la página queda calmo.

## 3. Voice card

```
Voice: technical-dry
Pairs: exacto, no frío; seguro, no ruidoso
Person: "vos" para lo que hace quien usa el simulador; el producto como sujeto en las features
Sentences: de 8 a 16 palabras; una larga por sección, donde explica
Humour: ninguno
House words: simulador, escenario, componente, request, mensaje, evento (siempre la misma palabra)
Never: palabras de virtud sobre nosotros, juegos de palabras con el nombre, tiras de promesas
```

## 4. Plan por pantallas (1440x900)

| # | id | Idea | Visual (tipo) | Pantallas | Beat |
|---|---|---|---|---|---|
| 1 | hero | Qué es y para quién, con un número | El canvas en vivo en el marco (objeto) | 1 | efecto `grain-gradient` |
| 2 | `#demo` | Probalo acá mismo | `app-frame`: el simulador entero con selector de escenario, canvas e inspector con los pasos (objeto) | 1 | |
| 3 | `#paquetes` | Cada request, mensaje y evento se ve | `split-text-left`: un diagrama que late (cliente, balanceador, tres servidores) con las formas de los paquetes (diagrama) | 1 | |
| 4 | `#componentes` | Once piezas con su inspector | Grilla de 11 con los íconos Lucide en su color (íconos) | 1 (2 a 768) | `line-carries-colour` |
| 5 | `#escenarios` | Doce escenarios en seis temas | `tabs-tour`: una pestaña por tema, con la captura del grafo y sus pasos (objeto) | 2 | |
| 6 | `#cifras` | Las cifras del simulador | Declaración con tres cifras (tipo) | 1 | `counter-rolls` |
| 7 | `#texto` | La arquitectura como texto y el DSL | `bento`: el popup de texto, el DSL y la exportación `.arch` como fragmentos de UI (fragmentos) | 1 | |
| 8 | `#preguntas` | Preguntas | `faq` (sección calma, sin imagen) | 1 | |
| | `footer.closing` | Cierre | `close-word` + `footer-dark` | 1 | |

El objeto entero (el simulador) aparece en tres líneas (hero, `#demo`, `#escenarios`), que es el máximo. Las demás secciones usan diagrama, íconos, tipo y fragmentos. Ningún layout se repite entre vecinas.

## 5. Borrador del copy

### Español

**Nav:** Demo · Escenarios · Componentes · GitHub · ES/EN · **Probá el simulador**

**Hero**
- Pill: Gratis · sin registro · código abierto
- h1: Simulador de arquitecturas de software en tu navegador
- Lead: Armá un sistema con 11 componentes y mirá cómo viajan los requests, los mensajes y los eventos. Cambiá la capacidad o apagá un servicio y fijate qué le pasa al resto.
- Botones: **Probá el simulador** · Ver la demo

**`#demo`**
- h2: El simulador real, con un escenario cargado
- Texto: Elegí un escenario, hacé click en un nodo y cambiá sus valores en el inspector. La guía de la derecha explica cada paso.
- Botón: Seguir en el simulador ↗

**`#paquetes`**
- h2: Requests, mensajes y eventos, cada uno con su forma
- Texto: Los requests son círculos del color de su cliente, los mensajes de una cola son cuadrados y los eventos son rombos. Las respuestas vuelven por el mismo cable, pintadas según su código HTTP.

**`#componentes`**
- h2: Once componentes, cada uno con su inspector
- Texto: Capacidad, tiempo de proceso, tasa, reintentos, algoritmo de balanceo, prefijos de ruteo y TTL de cache.

**`#escenarios`**
- h2: Doce escenarios en seis temas
- Texto: Cada escenario muestra una sola arquitectura y una guía que la explica paso a paso, con experimentos para probar.
- Pestañas: Escalado · Estado y sesiones · Asincronía · Integración de servicios · Borde · Cache

**`#cifras`**
- h2: El simulador en números
- Cifras: 12 escenarios · 6 temas · 11 componentes

**`#texto`**
- h2: La arquitectura como texto
- Texto: El grafo entero en un formato parecido a PlantUML. Editalo y aplicalo en un solo paso de deshacer.
- Tarjetas: El formato del grafo · El DSL de comportamiento · Archivos `.arch` para exportar e importar

**`#preguntas`**
- ¿Cuesta algo? No. Es gratis, sin registro y el código está en GitHub.
- ¿Dónde se guarda mi grafo? En tu navegador. El link para compartir lleva el grafo comprimido en la URL.
- ¿Está en inglés? Sí. El selector ES/EN cambia el idioma al instante.
- ¿Tengo que instalar algo? No. Corre entero en el navegador.

**Close:** h2: Tu próxima arquitectura, probada en cinco minutos · **Probá el simulador** · NODARIUM a todo el ancho.

### English

**Nav:** Demo · Scenarios · Components · GitHub · ES/EN · **Try the simulator**

**Hero**
- Pill: Free · no sign-up · open source
- h1: Software architecture simulator in your browser
- Lead: Build a system from 11 components and watch requests, messages and events travel through it. Change the capacity or turn a service off and see what happens to the rest.
- Buttons: **Try the simulator** · See the demo

**`#demo`**
- h2: The real simulator, with a scenario loaded
- Text: Pick a scenario, click a node and change its values in the inspector. The guide on the right explains each step.
- Button: Continue in the simulator ↗

**`#paquetes`**
- h2: Requests, messages and events, each with its shape
- Text: Requests are circles in their client's color, queue messages are squares and events are diamonds. Responses ride back along the same wire, colored by their HTTP status.

**`#componentes`**
- h2: Eleven components, each with its inspector
- Text: Capacity, processing time, rate, retries, balancing algorithm, routing prefixes and cache TTL.

**`#escenarios`**
- h2: Twelve scenarios in six topics
- Text: Each scenario shows a single architecture and a guide that explains it step by step, with experiments to try.
- Tabs: Scaling · State and sessions · Asynchrony · Service integration · Edge · Cache

**`#cifras`**
- h2: The simulator in numbers
- Figures: 12 scenarios · 6 topics · 11 components

**`#texto`**
- h2: Architecture as text
- Text: The whole graph in a PlantUML-like format. Edit it and apply it in a single undo step.
- Cards: The graph format · The behavior DSL · `.arch` files to export and import

**`#preguntas`**
- Does it cost anything? No. It is free, needs no sign-up and the code is on GitHub.
- Where is my graph stored? In your browser. The share link carries the graph compressed in the URL.
- Is it in Spanish too? Yes. The ES/EN switch changes the language at once.
- Do I need to install anything? No. It runs entirely in your browser.

**Close:** h2: Your next architecture, tested in five minutes · **Try the simulator** · NODARIUM across the width.

Todos los hechos salen del README y del código: 11 componentes y 12 escenarios en 6 temas (`README.es.md`), el grafo en el hash de la URL comprimido con lz-string (`src/persistence/hash.ts`) y guardado en `localStorage` (`src/persistence/initial.ts`).

## 6. Cómo encaja en el stack

- **Dónde:** todo queda en `src/landing/` (React 19 + Vite). La landing tiene su propio `index.html` y el playground el suyo (`play/index.html`), así que los estilos nuevos no llegan a `/play`.
- **Tokens:** la paleta y la tipografía se escriben como el bloque `:root` que imprime `start.mjs css`, scopeado a la landing (`.landing` o el `index.html` de la landing), sin tocar `src/ui/theme.css`.
- **La demo:** `Demo.tsx` sigue usando las clases y los tokens del playground, porque muestra el producto tal cual es. El marco y el fondo que la rodean son los de la landing.
- **Dos instancias de React Flow:** el hero y `#demo` muestran el simulador. Para no cargar dos canvas al inicio, el del hero corre en modo de solo lectura sin toolbar, y el de `#demo` se monta cuando la sección se acerca a la pantalla (IntersectionObserver).
- **El kit de la skill:** `system.css`, `motion`, `layout`, `backgrounds`, el efecto `grain-gradient` y los dos momentos se copian a `public/assets/taste/` y se cargan como archivos planos desde el `index.html` de la landing, como pide la skill para un proyecto existente. Los componentes React usan las clases del kit (`.wrap`, `.grid`, `span-*`, `data-enter`).
- **Fuentes:** se reemplaza Inter por Reddit Sans solo en la landing. JetBrains Mono ya está.

## 7. La demo en el celular

Hoy el canvas queda en 340px de alto y los nodos no se leen. Propuesta:

- **Hero a 390:** el marco muestra una captura fija del escenario Load Balancer recortada al centro del grafo, a un tamaño donde se leen los nombres. Sin React Flow.
- **`#demo` a 390:** el selector de escenario y, debajo, la captura del escenario elegido más su lista de pasos. Las capturas se generan en el build, una por escenario y por idioma.
- **Escritorio y tablet (768 y más):** el simulador en vivo como hoy.

## 8. Decisiones abiertas para Gastón

1. **Abandonar el violeta y el celeste del brand.** La paleta dealeada es grafito y naranja. El playground sigue con su tema de vidrio azul, así que la landing y `/play` se verían distintas. Opciones: aceptar la diferencia, pedir otra paleta pasando los colores del brand con `start.mjs brand`, o retocar después el tema del playground (fuera de este plan). Además el naranja del acento puede confundirse con el rojo del 5xx.
2. **Una pantalla por sección o una demo grande.** La regla de la skill deja el simulador del hero en 335px visibles a 1440x900, con la versión completa en `#demo`. Si preferís la demo grande en la primera pantalla, el hero deja de cumplir `hero-screen` y hay que justificarlo en `waivers.json`.
3. **Traer el kit de la skill a `public/assets`** (unos archivos CSS y JS planos, sin dependencias) o portar a mano solo los tokens y las reglas que se usan a `landing.css`. Copiar el kit es lo que la skill espera y lo que su gate chequea; portar es más liviano pero el gate puede marcar cosas que el kit resolvía.
4. **Capturas de los escenarios para el celular:** generarlas en el build (un script con Chrome headless) o guardarlas como archivos en el repo.
5. **El nombre del botón principal:** "Probá el simulador" en vez de "Abrir el playground". La skill pide un verbo de su lista y la categoría; "playground" sigue apareciendo como nombre de la ruta `/play`.

## 9. Pasos de implementación

1. Agregar `.taste-skill/` al `.gitignore`.
2. Desde el repo, armar el gate y dealear de nuevo (anotar si cambian las cartas):
   ```bash
   S=~/.claude/skills/design-taste-frontend
   node $S/scripts/gate.mjs --start dist/index.html --root dist --kind software \
     --category "simulador de arquitecturas de software" --primary "Probá el simulador"
   node $S/assets/layout/deal.mjs --type software --has ui --history .taste-skill/layout-history.json
   node $S/scripts/start.mjs deal --page software --trade "developer tools" --history .taste-skill/history.json
   node $S/scripts/start.mjs css --page software --palette graphite-safety-orange --type reddit --radius sharp --history .taste-skill/history.json
   node $S/scripts/moments.mjs pick --page software --count 2 --fits section,statement --history .taste-skill/history.json
   ```
3. Copiar el kit a `public/assets/taste/` y cargarlo en `index.html` (no en `play/index.html`).
4. Pasar el copy a `src/landing/copy.ts` y lintearlo con `copy-lint.mjs --kind software`.
5. Rehacer `Landing.tsx` sección por sección según la tabla de la sección 4: nav, hero, `#demo`, `#paquetes`, `#componentes`, `#escenarios`, `#cifras`, `#texto`, `#preguntas`, close y footer.
6. Montar el efecto y los momentos como dicen sus referencias (`effects-usage.md`, `moments.md`), no con scripts propios.
7. Agregar el head que falta: `og:image` (la captura del hero como `share.jpg`), `theme-color`, el skip link y las metas `page-type` y `site-kind`.
8. `npm run build` y, sobre `dist`, los chequeos: `copy-lint`, `consistency`, `check.mjs`, `shoot.mjs` a 1440, 1024, 820, 768 y 390, y `perf.mjs`.
9. `node $S/scripts/gate.mjs dist/index.html --root dist` hasta `GATE: PASS` (tres rondas como mucho), reconstruyendo antes de cada corrida. Lo que no se arregle va a `.taste-skill/waivers.json` con su motivo.
10. `npm run test`, `npm run typecheck` y `npm run lint` antes del PR.
