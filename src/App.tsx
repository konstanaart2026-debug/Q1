import { useCallback, useEffect, useId, useRef, useState } from 'react'

const categories = ['Все работы', 'Животные', 'Образы', 'Коллажи'] as const
type Category = (typeof categories)[number]
type Work = { id: string; title: string; technique?: string; alt: string }

const works: (Work & { category: Exclude<Category, 'Все работы'> })[] = [
  { id: 'tree-frog', title: 'Лягушка на ветке', category: 'Животные', alt: 'Красноглазая зелёная лягушка на ветке рядом с рыбой' },
  { id: 'ram', title: 'Баран', category: 'Животные', alt: 'Портрет барана с закрученными рогами и полосатыми подвесками' },
  { id: 'frog', title: 'Лягушка на камнях', category: 'Животные', alt: 'Зелёная лягушка на стопке разноцветных камней' },
  { id: 'warrior', title: 'Воительница XXI', technique: '100 × 80 см', category: 'Образы', alt: 'Воительница с копьём в головном уборе из перьев, рядом сидят птицы' },
  { id: 'collage-2', title: 'Коллаж 2', technique: 'Бумага, смешанная техника · 29,7 × 42 см', category: 'Коллажи', alt: 'Четыре чёрно-белые композиции с фигурами, рыбами и камнями' },
  { id: 'collage-3', title: 'Коллаж 3', technique: 'Бумага, смешанная техника · 29,7 × 42 см', category: 'Коллажи', alt: 'Изображения кошачьих морд поверх цветных отпечатков ладоней' },
  { id: 'he', title: 'Он', technique: 'Холст, акрил · 60 × 80 см', category: 'Животные', alt: 'Портрет мандрила с золотистыми глазами и кольцом в носу' },
  { id: 'other-side', title: 'С той стороны', technique: '100 × 80 см', category: 'Образы', alt: 'Девушка с поднятыми ладонями в окружении разноцветных рыб' },
  { id: 'ancestors', title: 'Скелеты забытых предков', technique: 'Бумага, смешанная техника · 65 × 50 см · 2023', category: 'Животные', alt: 'Белый скелет животного со спиральным хвостом на тёмном фоне' },
  { id: 'predator', title: 'Хищник', technique: '80 × 100 см', category: 'Животные', alt: 'Рыжая морда хищника с янтарными глазами крупным планом' },
]

const cat: Work = { id: 'cat', title: 'Рыбу не отдам', technique: 'Холст, акрил, масло · 100 × 80 см', alt: 'Портрет кота крупным планом с бирюзовыми глазами' }
const coverWorks = [cat, ...works.filter((work) => ['he', 'other-side', 'predator'].includes(work.id))]
const links = [{ href: '#gallery', label: 'Галерея' }, { href: '#about', label: 'О проекте' }]

function Arrow({ className = '', diagonal = false }: { className?: string; diagonal?: boolean }) {
  return <svg aria-hidden="true" className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    {diagonal ? <path d="M6 18 18 6M8 6h10v10" /> : <path d="M3 12h17m-6-6 6 6-6 6" />}
  </svg>
}

function Rosette({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={className} width="25" height="25" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.1">
    <path d="M16 2c1.4 7.5 6.5 12.6 14 14-7.5 1.4-12.6 6.5-14 14C14.6 22.5 9.5 17.4 2 16 9.5 14.6 14.6 9.5 16 2Z" />
    <path d="M8 8c4.8 3.1 11.2 3.1 16 0-3.1 4.8-3.1 11.2 0 16-4.8-3.1-11.2-3.1-16 0 3.1-4.8 3.1-11.2 0-16Z" />
  </svg>
}

function Artwork({ work, className, eager = false }: { work: Work; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={`${work.alt}. Изображение недоступно.`} className={`${className} grid place-items-center bg-forest text-paper`}><Rosette /></div>
    : <img className={className} src={`${import.meta.env.BASE_URL}je-mari/${work.id}.webp`} alt={work.alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

function CatPortrait({ lids }: { lids: React.RefObject<SVGGElement | null> }) {
  const id = useId()
  const src = `${import.meta.env.BASE_URL}je-mari/${cat.id}.webp`

  return <svg role="img" aria-label={cat.alt} viewBox="0 0 960 1200" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
    <defs>
      <clipPath id={`${id}-eyes`}>
        <path d="M10 410C34 366 91 337 156 337c79-4 148 24 171 93 20 63-21 128-92 144C146 594 48 552 19 475 9 449 5 426 10 410Z" />
        <path d="M636 448c25-72 83-117 159-119 76-2 137 35 158 77 14 44-12 120-80 157-71 38-164 35-212-15-28-29-38-60-25-100Z" />
      </clipPath>
      <linearGradient id={`${id}-shadow`} x2="0" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#171a16" stopOpacity=".2" />
        <stop offset="1" stopColor="#171a16" stopOpacity=".8" />
      </linearGradient>
    </defs>
    <image href={src} width="960" height="1200" />
    <g clipPath={`url(#${id}-eyes)`}>
      {/* The painted texture above the eyes moves with the lids. */}
      <g ref={lids} transform="translate(0 -300)">
        <svg x="0" y="300" width="960" height="255" viewBox="0 300 960 255" overflow="hidden" aria-hidden="true">
          <image href={src} y="270" width="960" height="1200" />
          <rect y="300" width="960" height="255" fill={`url(#${id}-shadow)`} />
          <path d="M0 503c89 65 224 73 341 3m287 5c104 68 233 56 332-16" fill="none" stroke="#211e17" strokeWidth="9" strokeLinecap="round" opacity=".8" />
        </svg>
      </g>
    </g>
  </svg>
}

function Cover({ onOpen }: { onOpen: (work: Work) => void }) {
  const [index, setIndex] = useState(0)
  const artwork = useRef<HTMLDivElement>(null)
  const lids = useRef<SVGGElement>(null)
  const blinkAnimation = useRef<Animation | null>(null)
  const current = coverWorks[index]
  const showingCat = current === cat
  const advance = (direction: number) => setIndex((value) => (value + direction + coverWorks.length) % coverWorks.length)
  const blink = useCallback(() => {
    if (!lids.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    blinkAnimation.current?.cancel()
    blinkAnimation.current = lids.current.animate([
      { transform: 'translateY(-300px)', easing: 'ease-in' },
      { transform: 'translateY(0)', offset: 0.38 },
      { transform: 'translateY(0)', offset: 0.49, easing: 'ease-out' },
      { transform: 'translateY(-300px)' },
    ], { duration: 340 })
  }, [])

  useEffect(() => {
    if (!showingCat) return
    let timeout: number
    const schedule = (delay: number) => {
      timeout = window.setTimeout(() => {
        const bounds = artwork.current?.getBoundingClientRect()
        if (!document.hidden && bounds && bounds.bottom > 0 && bounds.top < window.innerHeight && !document.querySelector('dialog[open]')) blink()
        schedule(4200 + Math.random() * 2800)
      }, delay)
    }
    schedule(2200)
    return () => {
      window.clearTimeout(timeout)
      blinkAnimation.current?.cancel()
    }
  }, [blink, showingCat])

  return <section aria-labelledby="hero-title" className="mx-auto max-w-[1440px] px-5 pt-5 sm:px-8 sm:pt-7 lg:px-14">
    <div
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse' || !artwork.current) return
        const bounds = event.currentTarget.getBoundingClientRect()
        artwork.current.style.setProperty('--cover-x', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 20}px`)
        artwork.current.style.setProperty('--cover-y', `${((event.clientY - bounds.top) / bounds.height - 0.5) * 16}px`)
      }}
      onPointerLeave={() => {
        artwork.current?.style.removeProperty('--cover-x')
        artwork.current?.style.removeProperty('--cover-y')
      }}
      className="relative isolate flex min-h-[520px] flex-col overflow-hidden bg-forest text-paper sm:min-h-[540px]"
    >
      <div ref={artwork} className="pointer-events-none absolute inset-0 -z-20 scale-[1.045] translate-x-[var(--cover-x,0px)] translate-y-[var(--cover-y,0px)] transition-transform duration-500 ease-out motion-reduce:transform-none motion-reduce:scale-none motion-reduce:translate-none">
        {coverWorks.map((work, position) => <div key={work.id} aria-hidden={index !== position} className={`absolute inset-0 transition-opacity duration-500 ${index === position ? 'opacity-100' : 'opacity-0'}`}>
          {work === cat
            ? <div className="absolute inset-x-0 top-0 h-66 md:inset-y-0 md:right-0 md:left-auto md:h-full md:w-[64%] md:[mask-image:linear-gradient(90deg,transparent,#000_26%)]">
                <CatPortrait lids={lids} />
              </div>
            : <Artwork work={work} eager className="absolute inset-y-0 right-0 h-full w-full object-cover object-[center_30%] sm:w-[70%] sm:[mask-image:linear-gradient(90deg,transparent,#000_32%)]" />}
        </div>)}
      </div>
      <div className={`pointer-events-none absolute inset-0 -z-10 ${showingCat
        ? 'bg-[linear-gradient(180deg,transparent_120px,#252e21_262px)] md:bg-[linear-gradient(90deg,#11190feb,#11190fb0_35%,transparent_70%),linear-gradient(0deg,#11190fdd,transparent_27%)]'
        : 'bg-[linear-gradient(90deg,#11190ff5_0%,#11190fde_34%,#11190f30_75%),linear-gradient(0deg,#11190fdb,transparent_33%)] sm:bg-[linear-gradient(90deg,#11190feb_0%,#11190fba_27%,#11190f00_67%),linear-gradient(0deg,#11190fc9,transparent_28%)]'}`} />
      <div className={`flex flex-1 flex-col justify-center px-6 pb-6 sm:px-12 md:pt-13 lg:px-[66px] ${showingCat ? 'pt-52' : 'pt-13'}`}>
        <div className="max-w-[670px]">
          <p className="mb-5 flex items-center gap-3 text-sm font-medium tracking-[0.15em] text-gold uppercase"><span className="w-7 border-t border-current" /> Искусство о природе</p>
          <h1 id="hero-title" className="font-display text-[clamp(3.05rem,7.1vw,7.1rem)] leading-[0.83] font-semibold tracking-[-0.044em]">
            Дикая природа<br /><em className="font-medium text-gold">в искусстве</em>
          </h1>
          <p className="mt-7 max-w-[350px] text-[15px] leading-relaxed text-[#ece7d9] sm:text-base">Галерея анималистики — о характере, красоте и тихой силе живого мира.</p>
          <div className="mt-7 flex flex-wrap items-center gap-2 sm:gap-3">
            <a href="#gallery" className="inline-flex min-h-12 items-center gap-5 bg-[#e8dbbd] px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper">Смотреть коллекцию <Arrow /></a>
            {showingCat && <button type="button" onClick={blink} className="inline-flex min-h-12 cursor-pointer items-center gap-2 border border-gold/60 bg-forest/65 px-3 text-sm text-paper transition-colors hover:bg-gold hover:text-ink motion-reduce:hidden">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" /><circle cx="12" cy="12" r="2.5" /></svg>
              Моргни, кот
            </button>}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-3 px-4 pb-4 sm:gap-y-2 sm:px-7 sm:pb-5">
        <div role="group" aria-label="Переключение иллюстраций обложки" onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          event.preventDefault()
          advance(event.key === 'ArrowLeft' ? -1 : 1)
        }} className="flex items-center gap-1.5">
          {[-1, 1].map((direction) => <button key={direction} type="button" aria-label={direction < 0 ? 'Предыдущая иллюстрация обложки' : 'Следующая иллюстрация обложки'} onClick={() => advance(direction)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-gold/60 bg-[#11190f]/70 text-paper transition-colors hover:border-gold hover:bg-gold hover:text-ink"><Arrow className={direction < 0 ? 'rotate-180' : ''} /></button>)}
          <span aria-hidden="true" className="ml-1 text-sm whitespace-nowrap text-gold tabular-nums">{String(index + 1).padStart(2, '0')} / {String(coverWorks.length).padStart(2, '0')}</span>
        </div>
        <p role="status" className="sr-only">Иллюстрация {index + 1} из {coverWorks.length}: {current.title}</p>
        <button type="button" aria-label={`Посмотреть работу «${current.title}» крупным планом`} onClick={() => onOpen(current)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-left text-sm text-paper hover:underline">
          «{current.title}» <Arrow diagonal className="size-4 shrink-0 text-gold" />
        </button>
      </div>
    </div>
  </section>
}

function WorkCard({ work, onOpen }: { work: Work; onOpen: () => void }) {
  return <article className="border-b border-rule pb-4">
    <button type="button" onClick={onOpen} aria-label={`Посмотреть работу «${work.title}»`} className="group block w-full cursor-pointer text-left">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e3d6]">
        <Artwork work={work} className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="flex items-center justify-between gap-3 pt-3.5">
        <div>
          <h3 className="font-display text-[29px] leading-tight font-semibold">{work.title}</h3>
          {work.technique && <p className="mt-1 text-sm text-muted">{work.technique}</p>}
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-rule transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-paper"><Arrow diagonal /></span>
      </div>
    </button>
  </article>
}

function Lightbox({ work, onClose, onStep }: { work: Work; onClose: () => void; onStep?: (direction: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const node = dialog.current
    const opener = document.activeElement
    node?.showModal()
    closeButton.current?.focus()
    return () => {
      node?.close()
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus()
    }
  }, [])

  return <dialog ref={dialog} aria-labelledby="artwork-title" onCancel={(event) => { event.preventDefault(); onClose() }} onClick={(event) => { if (event.currentTarget === event.target) onClose() }} onKeyDown={(event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') onStep?.(event.key === 'ArrowLeft' ? -1 : 1)
  }} className="m-auto max-h-[calc(100dvh-2rem)] w-[min(54rem,calc(100%-2rem))] overflow-auto bg-paper text-ink backdrop:bg-[#111810]/80">
    <div className="relative p-3 sm:p-5">
      <Artwork key={work.id} work={work} eager className="h-[min(64dvh,590px)] w-full bg-forest object-contain" />
      <button ref={closeButton} type="button" aria-label="Закрыть просмотр" onClick={onClose} className="absolute top-5 right-5 grid size-11 cursor-pointer place-items-center rounded-full bg-paper text-2xl sm:top-7 sm:right-7"><span aria-hidden="true">×</span></button>
      <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-3">
        <div><h2 id="artwork-title" className="font-display text-3xl font-semibold">{work.title}</h2>{work.technique && <p className="text-sm text-muted">{work.technique}</p>}</div>
        {onStep && <div className="flex gap-2">{[-1, 1].map((direction) => <button key={direction} type="button" aria-label={direction < 0 ? 'Предыдущая работа' : 'Следующая работа'} onClick={() => onStep(direction)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-rule hover:bg-[#e7e0d1]"><Arrow className={direction < 0 ? 'rotate-180' : ''} /></button>)}</div>}
      </div>
    </div>
  </dialog>
}

export default function App() {
  const [category, setCategory] = useState<Category>('Все работы')
  const [preview, setPreview] = useState<{ work: Work; collection: Work[] } | null>(null)
  const visibleWorks = category === 'Все работы' ? works : works.filter((work) => work.category === category)
  const step = preview && preview.collection.length > 1 ? (direction: number) => {
    const { work, collection } = preview
    const index = collection.indexOf(work)
    setPreview({ collection, work: collection[(index + direction + collection.length) % collection.length] })
  } : undefined

  return (
    <div id="top" className="min-h-screen">
      <header className="border-b border-rule">
        <div className="mx-auto grid min-h-[74px] max-w-[1440px] grid-cols-[1fr_auto] items-center gap-x-4 px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr] lg:px-14">
          <a href="#top" aria-label="JeMari — главная" className="flex min-h-11 w-fit items-center gap-2.5 font-display text-[34px] leading-none font-semibold tracking-[-0.06em]">
            <Rosette className="text-bronze" /> JeMari<span className="-ml-1.5 text-bronze">.</span>
          </a>
          <nav aria-label="Основная навигация" className="flex items-center gap-5 sm:gap-9">
            {links.map((link) => <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center text-sm hover:text-bronze">{link.label}</a>)}
          </nav>
          <p className="hidden items-center justify-self-end gap-2.5 text-sm text-muted md:flex"><span className="size-1.5 rounded-full bg-bronze" /> Онлайн-галерея анималистики</p>
        </div>
      </header>

      <main>
        <Cover onOpen={(work) => setPreview({ work, collection: coverWorks })} />

        <section id="gallery" aria-labelledby="gallery-title" className="mx-auto max-w-[1440px] scroll-mt-6 px-5 pt-12 pb-16 sm:px-8 lg:px-14 lg:pt-[58px] lg:pb-22">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-rule pb-5">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold tracking-[0.15em] text-bronze uppercase"><Rosette className="size-4" /> Коллекция JeMari</p>
              <h2 id="gallery-title" className="mt-2 font-display text-[clamp(3rem,5vw,4.5rem)] leading-none font-semibold tracking-[-0.04em]">Галерея работ</h2>
            </div>
            <div role="group" aria-label="Фильтр по подборкам" className="flex flex-wrap gap-1.5 sm:gap-2">
              {categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`min-h-11 cursor-pointer border px-3.5 text-sm transition-colors sm:px-4 ${category === item ? 'border-forest bg-forest text-paper' : 'border-rule text-muted hover:border-bronze hover:text-ink'}`}>{item}</button>)}
            </div>
          </div>
          <p role="status" className="sr-only">Работ в подборке: {visibleWorks.length}</p>
          <div className="mt-5 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6">
            {visibleWorks.map((work) => <WorkCard key={work.id} work={work} onOpen={() => setPreview({ work, collection: visibleWorks })} />)}
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className="scroll-mt-6 bg-forest px-5 py-16 text-center text-paper sm:px-8 sm:py-22">
          <Rosette className="mx-auto mb-4 text-gold" />
          <h2 id="about-title" className="font-display text-[clamp(3rem,6vw,5rem)] leading-none tracking-[-0.04em]">О галерее JeMari</h2>
          <p className="mx-auto mt-5 max-w-[510px] text-base leading-relaxed text-[#ece7d9]">JeMari — онлайн-галерея анималистики. В коллекции соседствуют портреты животных, фантастические образы и коллажи.</p>
          <a href="#gallery" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-gold hover:underline">Вернуться к работам <Arrow /></a>
        </section>
      </main>

      <footer className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-5 py-5 sm:px-8 lg:px-14">
        <a href="#top" className="inline-flex min-h-11 items-center gap-2 font-display text-[28px] font-semibold tracking-[-0.05em]"><Rosette className="size-5 text-bronze" /> JeMari</a>
        <p className="text-sm text-muted">© {new Date().getFullYear()} JeMari</p>
      </footer>
      {preview && <Lightbox work={preview.work} onClose={() => setPreview(null)} onStep={step} />}
    </div>
  )
}
