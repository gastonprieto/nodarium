import { Analytics } from '@vercel/analytics/react'
import { lazy, type ReactNode, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { defaultRegistry } from '../components/index'
import { LANGS, useLang, useT } from '../i18n'
import { componentInfo, componentLabel } from '../i18n/componentText'
import { printGraphDsl } from '../persistence/dsl/print'
import { encodeHash } from '../persistence/hash'
import { getPresets, TOPICS } from '../presets'
import { stripHash } from '../ui/analytics'
import { toneColor } from '../ui/colors'
import { CLIENT_COLORS } from '../components/client'
import { Icon } from '../ui/Icon'
import { Logo } from '../ui/Logo'
import { useIsMobile } from '../ui/useIsMobile'
import { COPY } from './copy'
import { PLAY_PATH } from './legacyLink'
import './landing.css'

// The live simulator (engine, React Flow, the inspector) is most of the page's code: it loads when #demo comes near.
const Demo = lazy(() => import('./Demo').then((m) => ({ default: m.Demo })))

/** Mounts its children once the element is within a screen of the viewport. */
function WhenNear({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || near) return
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), {
      rootMargin: '100% 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [near])
  return (
    <div ref={ref} className={className}>
      {near && <Suspense fallback={null}>{children}</Suspense>}
    </div>
  )
}

const REPO_URL = 'https://github.com/gastonprieto/nodarium'
const SPEC_URL = `${REPO_URL}/blob/main/docs/graph-dsl-spec.md`
const KIT = '/assets/taste'

/** The scenario each topic's tab shows (its capture is public/landing/<lang>/topic-<topic>.webp). */
const TOPIC_SHOT: Record<string, string> = {
  scaling: 'load-balancer',
  sessions: 'sessions-memory',
  async: 'queue',
  integration: 'pubsub',
  edge: 'reverse-proxy',
  cache: 'cache',
}

/**
 * The kit's scripts (nav sheet, tabs, the effect, the moments, the hover layer) read the page once, so
 * they start after React has drawn it. Once per page load.
 */
let kitStarted = false
function startKit() {
  if (kitStarted) return
  kitStarted = true
  for (const src of ['system.js', 'motion/motion.js', 'layout/layout.js']) {
    const s = document.createElement('script')
    s.type = 'module'
    s.src = `${KIT}/${src}`
    document.body.append(s)
  }
}

/** Graph text with its keywords marked: the kind of each node, the DSL's verbs and the comments. */
const KEYWORDS = /^(\s*)(client|service|database|load-balancer|reverse-proxy|cache|queue|worker|dlq|broker|subscriber|on request|call|reply|publish|query|fail|behavior:)(?=\s|$|:)/
function highlight(text: string) {
  return text.split('\n').map((line, i) => {
    const comment = /^\s*#/.test(line)
    const m = comment ? null : KEYWORDS.exec(line)
    return (
      <span key={i}>
        {comment ? (
          <span className="c">{line}</span>
        ) : m ? (
          <>
            {m[1]}
            <span className="k">{m[2]}</span>
            {line.slice(m[0].length)}
          </>
        ) : (
          line
        )}
        {'\n'}
      </span>
    )
  })
}

/** The palette's families, in its order. */
const GROUPS = ['edge', 'compute', 'data', 'messaging'] as const

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  )
}

function LangSwitch() {
  const lang = useLang((s) => s.lang)
  const setLang = useLang((s) => s.setLang)
  return (
    <div className="l-lang" role="group" aria-label="Idioma / Language">
      {LANGS.map((l) => (
        <button key={l} type="button" aria-pressed={l === lang} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export function Landing() {
  const lang = useLang((s) => s.lang)
  const c = COPY[lang]
  const mobile = useIsMobile()
  const img = (name: string) => `/landing/${lang}/${name}.webp`

  // The i18n store sets the playground's title on every language change; the landing keeps its own.
  useEffect(() => {
    document.title = c.title
  }, [c.title])
  useEffect(startKit, [])

  const components = useMemo(
    () =>
      defaultRegistry.list().map((def) => ({
        type: def.type,
        group: def.group,
        icon: def.icon,
        color: def.type === 'client' ? CLIENT_COLORS[0] : toneColor(def.color),
        label: componentLabel(lang, def.type, def),
        summary: componentInfo(lang, def)?.summary ?? '',
      })),
    [lang],
  )
  const t = useT()
  const presets = useMemo(() => getPresets(lang), [lang])
  // The orchestration scenario as the Text button prints it: the graph format and the behavior DSL in one.
  const graphText = useMemo(
    () => printGraphDsl(presets.find((p) => p.id === 'orchestration')!.graph).replace(/^@architecture v1\n\n/, ''),
    [presets],
  )

  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            {c.skip}
          </a>
          <a className="nav__logo" href="#top">
            <Logo />
            Nodarium
          </a>
          <nav className="nav__links" aria-label={c.nav.label}>
            <div className="nav__item">
              <a className="nav__link" href="#demo">
                {c.nav.demo}
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#pasos">
                {c.nav.steps}
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#componentes">
                {c.nav.components}
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#escenarios">
                {c.nav.scenarios}
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#preguntas">
                {c.nav.faq}
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <LangSwitch />
            <a className="btn btn--primary" href={PLAY_PATH}>
              {c.open}
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label={c.menu}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO: centred, the simulator's window in the lit frame (the page's one effect, grain-gradient) */}
        <section className="hero hero--centred" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__c">
                <span className="pill">
                  <span>{c.hero.pill[0]}</span>
                  <span className="muted">{c.hero.pill[1]}</span>
                </span>
                <h1 id="hero-h">{c.hero.h1}</h1>
                <p className="hero__lead">{c.hero.lead}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={PLAY_PATH}>
                    {c.open}
                    <Arrow />
                  </a>
                  <a className="btn btn--secondary" href="#demo">
                    {c.hero.second}
                  </a>
                </div>
              </div>
              <div className="hero__window" data-fx="grain-gradient" data-fx-seed="7">
                <img className="ly-piece l-shot" src={img('hero')} alt={c.hero.alt} width={1920} height={840} fetchPriority="high" />
              </div>
            </div>
          </div>
        </section>

        {/* APP-FRAME: the real simulator, live */}
        <section className="section" id="demo" aria-labelledby="demo-h" style={{ ['--hm' as string]: 2 }}>
          <div className="wrap">
            <div className="grid l-head">
              <h2 id="demo-h" className="span-5">
                {c.demo.h2}
              </h2>
              <p className="span-6 start-7">
                {mobile ? c.demo.textMobile : c.demo.text}{' '}
                <a className="link" href={PLAY_PATH}>
                  {c.demo.more}
                </a>
              </p>
            </div>
            <WhenNear className="fill l-demo">
              <Demo />
            </WhenNear>
          </div>
        </section>

        {/* STEPS: pinned-chapters, the three steps of a build beside one frame */}
        <section className="section" id="pasos" style={{ ['--h' as string]: 2 }} data-moment="pinned-chapters" aria-labelledby="pasos-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="pasos-h">{c.steps.h2}</h2>
              <ol className="mo-pc__steps">
                {c.steps.items.map((step, i) => (
                  <li key={i} className="mo-pc__step">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    <figure className="mo-pc__visual">
                      <img src={img(['step-build', 'step-tune', 'step-run'][i])} alt={step.alt} width={1560} height={1170} loading="lazy" />
                    </figure>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mo-pc__visuals frame" />
          </div>
        </section>

        {/* COMPONENTS: the eleven pieces, each with its own icon and color */}
        <section className="section" id="componentes" aria-labelledby="componentes-h" style={{ ['--hm' as string]: 2 }}>
          <div className="wrap">
            <div className="section-head">
              <h2 id="componentes-h">
                {c.components.h2} <span className="muted">{c.components.run}</span>
              </h2>
            </div>
            {/* the simulator's palette as a panel: the eleven components in their four families */}
            <div className="frame l-palette ui ui-palette">
              {GROUPS.map((g) => (
                <div key={g} className="l-palette__group">
                  <h3 className="l-palette__title">{t(`palette.groups.${g}`)}</h3>
                  <ul>
                    {components
                      .filter((comp) => comp.group === g)
                      .map((comp) => (
                        <li key={comp.type} style={{ ['--node-color' as string]: comp.color }}>
                          <div className="l-node">
                            <span className="l-node__icon" aria-hidden="true">
                              <Icon name={comp.icon} size={18} />
                            </span>
                            <span className="l-node__text">
                              <h4>{comp.label}</h4>
                              <code>{comp.type}</code>
                            </span>
                          </div>
                          <p>{comp.summary}</p>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SCENARIOS: tabs-tour, one tab per topic, then the figures (counter-rolls) */}
        <section className="section" id="escenarios" aria-labelledby="escenarios-h" style={{ ['--hm' as string]: 2 }}>
          <div className="wrap">
            <div className="grid grid--top l-tour">
              <div className="span-5">
                <div className="section-head">
                  <h2 id="escenarios-h">
                    {c.scenarios.h2} <span className="muted">{c.scenarios.run}</span>
                  </h2>
                </div>
                <div className="tabs" role="tablist" aria-label={c.nav.scenarios}>
                  {TOPICS.map((topic, i) => (
                    <button
                      key={topic.id}
                      type="button"
                      className="tab"
                      role="tab"
                      id={`tab-${topic.id}`}
                      aria-selected={i === 0}
                      aria-controls={`panel-${topic.id} screen-${topic.id}`}
                    >
                      {c.scenarios.tabs[topic.id]}
                    </button>
                  ))}
                </div>
                {TOPICS.map((topic, i) => {
                  const shot = presets.find((p) => p.id === TOPIC_SHOT[topic.id])!
                  const names = presets.filter((p) => p.topic === topic.id).map((p) => p.name)
                  return (
                    <div
                      key={topic.id}
                      className="l-tour__panel"
                      role="tabpanel"
                      id={`panel-${topic.id}`}
                      aria-labelledby={`tab-${topic.id}`}
                      hidden={i !== 0}
                    >
                      <p>{shot.description}</p>
                      <p className="muted">
                        {c.scenarios.inTopic} {names.join(' · ')}.
                      </p>
                      <a className="link" href={PLAY_PATH + encodeHash(shot.graph)}>
                        {c.scenarios.openScenario}
                      </a>
                    </div>
                  )
                })}
              </div>
              <div className="frame frame--split span-6 start-7 l-tour__frame">
                <div className="stage stage--fade-br">
                  {TOPICS.map((topic, i) => {
                    const shot = presets.find((p) => p.id === TOPIC_SHOT[topic.id])!
                    return (
                      <div key={topic.id} id={`screen-${topic.id}`} className="at-corner" hidden={i !== 0}>
                        <img
                          className="l-shot"
                          src={img(`topic-${topic.id}`)}
                          alt={c.scenarios.alt.replace('{name}', shot.name)}
                          width={1920}
                          height={1050}
                          loading="lazy"
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            <div className="grid l-figures" data-moment="counter-rolls">
              {c.scenarios.figures.map((f) => (
                <div key={f.label} className="span-3">
                  <p className="t-stat">{f.value}</p>
                  <p className="t-small muted">{f.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ: the page's split, every answer open */}
        <section className="section" id="preguntas" aria-labelledby="preguntas-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 section-head">
                <h2 id="preguntas-h">{c.faq.h2}</h2>
                <p>{c.faq.lead}</p>
              </div>
              <div className="faq span-6 start-7">
                {c.faq.items.map((item) => (
                  <div key={item.q} className="faq__item">
                    <h3>{item.q}</h3>
                    <p>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* TEXT: split, the words left, a whole scenario printed as text right (cut by the section's foot) */}
        <section className="section" id="texto" aria-labelledby="texto-h">
          <div className="wrap">
            <div className="grid grid--top fill l-textgrid">
              <div className="span-5 l-text">
                <h2 id="texto-h">{c.text.h2}</h2>
                <p>{c.text.lead}</p>
                <p>{c.text.dsl}</p>
                <a className="link" href={SPEC_URL}>
                  {c.text.spec}
                </a>
              </div>
              <div className="span-6 start-7 l-code">
                <pre role="img" aria-label={c.text.graphLabel}>
                  {highlight(graphText)}
                </pre>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--word">
            <div className="section-head--split">
              <div>
                <h2 id="close-h">{c.close.h2}</h2>
                <p className="t-lead">{c.close.lead}</p>
              </div>
              <a className="btn btn--primary" href={PLAY_PATH}>
                {c.open}
                <Arrow />
              </a>
            </div>
            <p className="close__word" aria-hidden="true">
              Nodarium
            </p>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top">
                  <Logo />
                  Nodarium
                </a>
                <p className="footer__lede">{c.footer.lede}</p>
              </div>
              <div className="span-4 footer__col">
                <h3>{c.footer.product}</h3>
                <ul>
                  <li>
                    <a href="#demo">{c.nav.demo}</a>
                  </li>
                  <li>
                    <a href="#pasos">{c.nav.steps}</a>
                  </li>
                  <li>
                    <a href="#componentes">{c.nav.components}</a>
                  </li>
                  <li>
                    <a href="#escenarios">{c.nav.scenarios}</a>
                  </li>
                </ul>
              </div>
              <div className="span-4 footer__col">
                <h3>{c.footer.project}</h3>
                <ul>
                  <li>
                    <a href={REPO_URL}>{c.footer.repo}</a>
                  </li>
                  <li>
                    <a href={SPEC_URL}>{c.footer.spec}</a>
                  </li>
                  <li>
                    <a href="#preguntas">{c.nav.faq}</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>© 2026 Nodarium · {c.footer.license}</span>
              <LangSwitch />
            </div>
          </div>
        </div>
      </footer>
      <Analytics beforeSend={stripHash} />
    </>
  )
}
