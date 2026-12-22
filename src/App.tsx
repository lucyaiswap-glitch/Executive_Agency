import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

type IconName = 'phone' | 'search' | 'arrow' | 'left' | 'down' | 'sun' | 'calendar' | 'chat' | 'menu' | 'x' | 'mail' | 'check' | 'pin' | 'bolt'
const paths: Record<IconName, ReactNode> = {
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5l2.8.7a2 2 0 0 1 1.8 2.1Z"/>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  left: <path d="M20 12H5m6-6-6 6 6 6"/>,
  down: <path d="m6 9 6 6 6-6"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/></>,
  chat: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.8-4A8.5 8.5 0 1 1 21 11.5Z"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  x: <path d="m6 6 12 12M6 18 18 6"/>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  check: <><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  bolt: <path d="M13 2 4 14h7l-1 8 10-12h-7l1-8Z"/>,
}
function Icon({ name, className = 'size-4' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

const wrap = 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'
const cream = 'rounded-2xl border border-amber-200/50 bg-linear-to-br from-amber-50 via-[#fcfaeb] to-[#fff8ee] p-5 shadow-[0_0_30px_#ebac2b12] md:p-8 dark:from-[#262013] dark:via-[#242017] dark:to-neutral-900'
const darkWash = 'bg-[radial-gradient(ellipse_at_15%_15%,#242015_0%,#111_48%,#101010_80%,#161616_100%)] text-white'
const goldButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-5 text-center text-sm font-bold text-neutral-950 hover:bg-[#f8bf48]'
const shadow = 'shadow-[0_10px_24px_#ebac2b38]'
const phone = '1-888-555-0148'
const tel = 'tel:+18885550148'
const email = 'bookings@keynotebooking.example'
const recentInfo = { kind: 'info', title: 'Recent Bookings', text: 'This independent demo does not track or confirm real bookings. Browse Latest Insights & Success Stories for examples of the events and speakers featured in the reference.' } as const
const slug = (s: string) => s.toLowerCase().replace(/[’']/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const media = (name: string) => `/media/${name.includes('.') ? name : `${name}.webp`}`
const talentLink = (name: string) => `/talent/${slug(name)}`
const directoryLink = (q = '') => `/talent${q ? `?q=${encodeURIComponent(q)}` : ''}`

function Photo({ src, alt = '', className = '', eager = false }: { src: string; alt?: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])
  return failed ? <div role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`${className} grid place-items-center bg-neutral-800 text-center text-sm text-white`}>{alt || 'Image unavailable'}</div> :
    <img src={media(src)} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)}/>
}

function Brand({ muted = false, big = false }: { muted?: boolean; big?: boolean }) {
  return <a href="/" aria-label="Keynote Booking home — independent demo" className={`inline-flex flex-col leading-none whitespace-nowrap text-white ${big ? 'text-[clamp(1.65rem,3vw,2.2rem)]' : 'text-[clamp(1.25rem,2.2vw,1.95rem)]'}`}>
    <span className="flex items-center font-light tracking-[-.10em]">KEYN<svg aria-hidden="true" className="-mx-px inline size-[1.25em] text-gold" viewBox="0 0 36 36" fill="none"><path d="m18 2 4.1 11.4 12 .4-9.5 7.4 3.3 11.6L18 26l-9.9 6.8 3.3-11.6-9.5-7.4 12-.4Z" stroke="currentColor" strokeWidth="1.7"/></svg>TE<span className={muted ? '' : 'text-gold'}>BOOKING</span></span>
    <span className="-mt-0.5 self-end text-[12px] font-medium tracking-[.025em]">INDEPENDENT DEMO</span>
  </a>
}

type Person = { name: string; desc: string; cats: string[]; fee: string; from?: string }
const person = (name: string, desc: string, cats: string[], fee = '$50,000 – $100,000', from?: string): Person => ({ name, desc, cats, fee, from })
const featured = [
  person('Misty Copeland', 'Iconic Ballet Dancer, New York Times Bestselling Author and Keynote Speaker', ['Motivational Speakers', 'Inspirational Speakers']),
  person('Barbara Corcoran', 'Entrepreneur Best Known From Shark Tank, Real Estate Mogul, and Keynote Speaker', ['Business Speakers', 'TV Personalities'], '$100,000 or more'),
  person('Robert Herjavec', 'Entrepreneur, Cybersecurity Expert, Keynote Speaker', ['Business Speakers', 'Entrepreneur Speakers'], '$100,000 or more'),
  person('Mae Jemison', 'Astronaut, The First Black Woman in Space and a Motivational STEM Speaker', ['Motivational Speakers', 'Education Speakers']),
  person('Daymond John', 'CEO and Founder of FUBU, Star of ABC’s Shark Tank, Branding Expert', ['Business Speakers', 'Entrepreneur Speakers']),
  person('Magic Johnson', 'Basketball Hall of Famer, Entrepreneur and Philanthropist', ['Sports Motivational Speakers', 'Business Speakers']),
  person('Kevin O’Leary', 'Entrepreneur, Investor and Shark Tank Personality', ['Business Speakers', 'TV Personalities']),
  person('Steve Wozniak', 'Co-Founder of Apple and Technology Innovator', ['Technology Speakers', 'Entrepreneur Speakers']),
]
const topics = ['Business Speakers', 'Diversity Speakers', 'Professional Speakers', 'Technology Speakers', 'Sports Motivational Speakers', 'Politics/World Issue Speakers']
const political = [
  person('Susan Rice', 'Former National Security Advisor and Head of White House Domestic Policy Council', [topics[5]]),
  person('Tucker Carlson', 'Leading Conservative Media Personality and Keynote Speaker Formerly of Fox News', [topics[5]]),
  person('Donna Brazile', 'Political Strategist, Author, Keynote Speaker', [topics[5]]),
  person('Mike Huckabee', 'Political Leader, Media Personality, Keynote Speaker', [topics[5]]),
  person('Bakari Sellers', 'Political Commentator, Social Justice Advocate, Keynote Speaker', [topics[5]]),
  person('Van Jones', 'Well Known CNN Commentator, Social Justice Advocate, Environmental Activist and Author', [topics[5]]),
  person('Dana Perino', 'Former White House Press Secretary and Co-Anchor of Fox News’ America’s Newsroom', [topics[5]]),
]
const relatedCats = ['Business Speakers', 'Entrepreneur Speakers', 'Technology Speakers', 'Innovation Experts']
const elon = person('Elon Musk', 'Tech Company Founder and Investor Best Known for Tesla, SpaceX and X Corp', relatedCats, '$100,000 or more', 'Texas-TX')
const similar = [
  person('Jake Knapp', 'Co-Founder of Character Capital, New York Times Bestselling Author', relatedCats.slice(0, 3), '$100,000 or more', 'Phoenix, AZ'),
  person('Jason Sosa', 'Entrepreneur, Innovation Strategist, Speaker', relatedCats.slice(0, 3), 'Available Upon Request', 'On Request'),
  person('Gus Balbontin', 'Start-Up Investor and Entrepreneur Who Is the Former Executive Director of Lonely Planet', relatedCats.slice(0, 3), '$30,000 – $50,000', 'Australia'),
  person('Steve Case', 'Co-Founder of AOL', relatedCats.slice(0, 3), 'Available Upon Request', 'On Request'),
  person('Krisztina Holly', 'Tech Maven and Serial Entrepreneur', relatedCats.slice(0, 3), 'Available Upon Request'),
  person('David Roberts', 'Award-Winning CEO & Serial Entrepreneur', relatedCats.slice(0, 3), 'Available Upon Request'),
]
const allPeople = [...featured, elon, ...similar, ...political]
const topicPeople = [[1, 2, 4, 6, 7, 5, 3], [0, 3, 5, 4, 1, 2, 7], [1, 3, 2, 0, 4, 5, 7], [7, 2, 3, 4, 6, 1, 5], [5, 0, 4, 1, 2, 6, 7]]
const collections = [
  [5, 'Hire the Top Business Speakers for Corporate Events and Conferences', 'Hire the top business speakers for your next corporate event or conference.', 'Business'],
  [6, 'The Best Artificial Intelligence Speakers Under $50,000', 'Discover the best artificial intelligence speakers under $50,000 who bring clarity to complex ideas.', 'Technology'],
  [7, 'Top Futurist Speakers', 'The top futurist speakers are visionary thinkers who decode emerging trends.', 'Technology'],
  [0, 'Interactive Keynote Speakers With Customized Experiences', 'Looking for a keynote speaker who will actively engage your audience?', 'Motivational'],
  [1, 'The Best Black History Month Speakers Under $20,000', 'Find inspiring voices for Black History Month.', 'Inspirational'],
  [2, 'The World’s Greatest Geopolitics Keynote Speakers', 'Explore big ideas and perspectives on world events.', 'Politics'],
  [3, 'Best Mental Health & Addiction Speakers Under $20,000', 'Find speakers who bring insight and empathy to the stage.', 'Motivational'],
  [4, 'World’s Greatest Entrepreneur Speakers', 'Discover business leaders and founders for your next event.', 'Entrepreneur'],
] as const
const articles = [
  ['DEC 21, 2026', 'The Ultimate Guide to Booking Leah Solivan for Your Next Event', 'Want a founder who built a household name? Leah Solivan shares how to turn an idea into a growing business.'],
  ['DEC 20, 2026', 'The Ultimate Guide to Booking Bert Jacobs for Your Corporate Event', 'Bert Jacobs is the co-founder of Life is Good and shares an optimistic approach to leadership and company culture.'],
  ['DEC 19, 2026', 'Hire Pandit Dasa: The Ultimate Guide to Bringing Mindful Leadership to Your Next Event', 'Pandit Dasa offers practical tools for workplace mindfulness, resilience, and engagement.'],
  ['DEC 18, 2026', 'The Ultimate Guide to Booking Andy Buckley for Your Next Corporate Event', 'Explore how Andy Buckley brings humor and storytelling to corporate gatherings.'],
] as const

function Carousel({ children, label, dots = false, className = '', gold = false }: { children: ReactNode[]; label: string; dots?: boolean; className?: string; gold?: boolean }) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [last, setLast] = useState(0)
  const measure = () => {
    const e = track.current
    if (!e || !e.children[1]) return { e, step: 1, count: 0 }
    const step = (e.children[1] as HTMLElement).offsetLeft - (e.children[0] as HTMLElement).offsetLeft
    return { e, step: step || 1, count: Math.ceil(Math.max(0, e.scrollWidth - e.clientWidth - 2) / (step || 1)) }
  }
  const update = () => { const { e, step, count } = measure(); if (e) { setLast(count); setActive(Math.min(count, Math.round(e.scrollLeft / step))) } }
  useEffect(() => {
    const observer = new ResizeObserver(update)
    if (track.current) observer.observe(track.current)
    update()
    return () => observer.disconnect()
  }, [children.length])
  const move = (target: number) => {
    const { e, step, count } = measure()
    e?.scrollTo({ left: (target < 0 ? count : target > count ? 0 : target) * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  const arrow = `absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full text-neutral-900 shadow-md ${gold ? 'bg-gold' : 'bg-white'}`
  return <div aria-label={label} className="min-w-0">
    <div className="relative">
      <div ref={track} onScroll={update} className={`relative flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] ${className}`}>{children}</div>
      {last > 0 && <>
        <button type="button" className={`${arrow} -left-2 sm:-left-4`} aria-label={`Previous ${label}`} onClick={() => move(active - 1)}><Icon name="left"/></button>
        <button type="button" className={`${arrow} -right-2 sm:-right-4`} aria-label={`Next ${label}`} onClick={() => move(active + 1)}><Icon name="arrow"/></button>
      </>}
    </div>
    {dots && last > 0 && <div className="mt-4 flex justify-center">{Array.from({ length: last + 1 }, (_, i) => <button className="grid h-11 min-w-7 place-items-center px-1" type="button" key={i} aria-label={`Go to ${label} position ${i + 1}`} aria-current={i === active} onClick={() => move(i)}><span className={`h-2 rounded-full ${i === active ? 'w-9 bg-gold shadow-[0_0_10px_#ebac2b60]' : 'w-2 bg-slate-400'}`}/></button>)}</div>}
  </div>
}

function PersonCard({ p, className = '' }: { p: Person; className?: string }) {
  return <a href={talentLink(p.name)} className={`group flex snap-start flex-col overflow-hidden rounded-xl border border-black/5 bg-white text-neutral-900 shadow-[0_8px_22px_#0000000b] dark:bg-neutral-800 dark:text-white ${className}`}>
    <div className="aspect-square overflow-hidden bg-neutral-800"><Photo src={slug(p.name)} alt={p.name} className="h-full w-full object-cover object-top transition-transform group-hover:scale-105"/></div>
    <div className="flex flex-1 flex-col gap-2 px-3.5 py-4">
      <h3 className="font-bold group-hover:underline">{p.name}</h3><span className="h-0.5 w-7 bg-gold"/>
      <p className="text-sm font-semibold leading-tight text-amber-800 dark:text-amber-300">{p.desc}</p>
      <ul className="space-y-0.5 text-sm leading-tight text-neutral-700 dark:text-neutral-200">{p.cats.slice(0, 2).map(c => <li key={c}><span className="mr-1.5 text-amber-700 dark:text-gold">•</span>{c}</li>)}</ul>
      <div className="mt-auto pt-2 text-sm text-neutral-700 dark:text-neutral-200"><span className="mr-1.5 text-amber-700 dark:text-gold">•</span>Fee: {p.fee}</div>
    </div>
  </a>
}

type ModalState = { kind: 'search' } | { kind: 'book'; name?: string; title?: string } | { kind: 'article'; index: number } | { kind: 'info'; title: string; text: string } | null
type Open = (state: ModalState) => void

function Header({ open, dark, toggle }: { open: Open; dark: boolean; toggle: () => void }) {
  const [menu, setMenu] = useState(false)
  const [topicMenu, setTopicMenu] = useState(false)
  const links = [['Speakers', '/talent'], ['Speaker Lists', '/#lists'], ['Recent Bookings', ''], ['About Us', '/#about'], ['Blog', '/#insights']]
  return <header className="sticky top-0 z-30 bg-[#0a0a0a] text-white">
    <div className="bg-linear-to-r from-[#f0b545] to-[#d99d3c] text-neutral-950">
      <div className={`${wrap} flex min-h-12 items-center justify-between gap-2`}>
        <div className="flex items-center gap-4"><a className="inline-flex min-h-11 items-center gap-2 text-sm font-bold" href={tel}><Icon name="phone"/>{phone}</a><span className="hidden text-sm font-semibold lg:inline">Book World-Class Speakers Today</span></div>
        <div className="flex gap-2">
          <button className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white/55 px-3 text-sm font-bold" onClick={() => open({ kind: 'book' })}><Icon name="chat"/>Book Now</button>
          <a href={tel} className="hidden min-h-11 items-center gap-1.5 rounded-full bg-white px-3 text-sm font-bold text-[#854900] sm:inline-flex"><Icon name="phone"/>Call Direct</a>
        </div>
      </div>
    </div>
    <div className={`${wrap} flex min-h-[72px] items-center justify-between gap-3`}>
      <Brand/>
      <nav aria-label="Main navigation" className="hidden items-center gap-3 lg:flex xl:gap-6">
        <div className="relative" onKeyDown={e => { if (e.key === 'Escape') { setTopicMenu(false); e.currentTarget.querySelector('button')?.focus() } }}>
          <button className="flex min-h-11 items-center gap-1 whitespace-nowrap text-sm font-semibold hover:text-gold" aria-expanded={topicMenu} onClick={() => setTopicMenu(!topicMenu)}>Speaker Topics <Icon name="down" className="size-3"/></button>
          {topicMenu && <div className="absolute top-full left-0 w-72 rounded-xl border border-white/15 bg-neutral-900 p-2 shadow-xl"><a href="/#topics" onClick={() => setTopicMenu(false)} className="block rounded-lg px-3 py-3 text-sm font-bold text-gold hover:bg-white/10">All Speaking Topics</a>{topics.map(t => <a key={t} href={directoryLink(t)} className="block rounded-lg px-3 py-3 text-sm hover:bg-white/10">{t}</a>)}</div>}
        </div>
        {links.map(([name, href]) => href ? <a key={name} href={href} className="flex min-h-11 items-center whitespace-nowrap text-sm font-semibold hover:text-gold">{name}</a> : <button key={name} onClick={() => open(recentInfo)} className="min-h-11 whitespace-nowrap text-sm font-semibold hover:text-gold">{name}</button>)}
        <button onClick={() => open({ kind: 'book', title: 'Contact Us' })} className="min-h-11 text-sm font-semibold hover:text-gold">Contact</button>
      </nav>
      <div className="flex shrink-0 items-center gap-2">
        <button onClick={() => open({ kind: 'search' })} aria-label="Search speakers" className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-[#1d1d1d] px-3 text-sm text-neutral-200"><Icon name="search" className="size-4 text-gold"/><span className="hidden xl:inline">Search</span></button>
        <button className="grid size-11 place-items-center rounded-full bg-white text-amber-800" onClick={toggle} aria-label="Dark theme" aria-pressed={dark}><Icon name="sun"/></button>
        <button className="grid size-11 place-items-center rounded-full text-white lg:hidden" aria-label="Navigation menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name={menu ? 'x' : 'menu'} className="size-6"/></button>
      </div>
    </div>
    {menu && <nav aria-label="Mobile navigation" className={`${wrap} grid grid-cols-2 border-t border-white/15 py-2 lg:hidden`}><a href="/#topics" onClick={() => setMenu(false)} className="p-3 text-sm font-semibold">Speaker Topics</a>{links.map(([name, href]) => href ? <a key={name} href={href} onClick={() => setMenu(false)} className="p-3 text-sm font-semibold">{name}</a> : <button key={name} className="p-3 text-left text-sm font-semibold" onClick={() => { setMenu(false); open(recentInfo) }}>{name}</button>)}<button className="p-3 text-left text-sm font-semibold" onClick={() => { setMenu(false); open({ kind: 'book', title: 'Contact Us' }) }}>Contact</button></nav>}
  </header>
}

function Hero({ open }: { open: Open }) {
  const [slide, setSlide] = useState(0)
  const sets = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 1, 3, 6]]
  return <section className="bg-neutral-900 text-white">
    <div className="relative hidden h-[78vh] max-h-[820px] min-h-[600px] overflow-hidden lg:block">
      <div className="absolute inset-0 grid grid-cols-4" aria-hidden="true">{sets[slide].map(n => <Photo eager src={`speaker${n}`} key={n} className="h-full min-w-0 w-full object-cover"/>)}</div>
      <div className="absolute inset-0 bg-linear-to-b from-black/42 via-black/50 to-neutral-900"/>
      <div className="absolute top-2 right-5 z-10 flex">{sets.map((_, i) => <button key={i} aria-label={`Hero image set ${i + 1}`} aria-pressed={slide === i} className="grid size-11 place-items-center" onClick={() => setSlide(i)}><span className={`h-1.5 rounded-full ${slide === i ? 'w-6 bg-gold' : 'w-1.5 bg-white/60'}`}/></button>)}</div>
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-3xl px-8 pb-10 text-center">
        <div className="mb-5 flex items-center justify-center gap-3 text-xs font-bold tracking-[.22em] text-gold uppercase"><span className="h-px w-8 bg-gold/60"/>Keynote Booking<span className="h-px w-8 bg-gold/60"/></div>
        <h1 className="mb-3 text-5xl leading-[1.08] font-extrabold tracking-tight xl:text-6xl">Book a Keynote Speaker</h1>
        <p className="mb-8 text-lg leading-relaxed text-neutral-200">Book world-class speakers for corporate events, conferences &amp; galas</p>
        <button onClick={() => open({ kind: 'search' })} className="mx-auto mb-4 flex w-full max-w-xl items-center gap-3 rounded-2xl bg-white p-2 pl-5 text-left text-sm text-neutral-600 shadow-lg"><Icon name="search" className="size-5"/><span className="flex-1">Search by name, topic, sport, or expertise...</span><span className="rounded-lg bg-gold px-5 py-2.5 font-semibold text-neutral-950">SEARCH</span></button>
        <a href={tel} className="inline-flex min-h-8 items-center gap-2 text-sm text-neutral-200 hover:text-white"><Icon name="phone" className="size-4 text-gold"/>{phone}</a>
      </div>
    </div>
    <div className="lg:hidden">
      <div className="relative">
        <Photo src="hero-mobile-new" className="w-full" alt="Keynote speakers on stage" eager/>
        <div className="absolute inset-0 bg-linear-to-b from-neutral-900/80 via-transparent to-neutral-900"/>
        <h1 className="absolute inset-x-3 top-5 text-center text-xl font-bold tracking-tight sm:text-3xl">Find Your <span className="text-gold">Perfect Speaker</span></h1>
        <p className="absolute inset-x-5 bottom-3 text-center text-base text-neutral-100">Book world-class speakers for corporate events, conferences &amp; galas</p>
      </div>
      <div className="grid gap-2.5 px-5 pt-3 pb-4">
        <button onClick={() => open({ kind: 'search' })} className="flex min-h-11 items-center gap-3 rounded-xl border border-white/25 bg-white/10 px-4 text-left text-sm text-neutral-200"><Icon name="search"/>Search speakers...</button>
        <a href="/talent" className={`${goldButton} rounded-xl`}>Browse All Speakers <Icon name="arrow"/></a>
        <a href={tel} className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-gold/60 text-sm font-bold text-gold"><Icon name="phone"/>Call {phone}</a>
      </div>
    </div>
  </section>
}

const logos = [['google.svg', 'Google'], ['electronic-arts.svg', 'Electronic Arts'], ['mcdonalds', 'McDonald’s'], ['american-cancer-society.svg', 'American Cancer Society'], ['big-brothers-big-sisters.svg', 'Big Brothers Big Sisters'], ['nami', 'NAMI'], ['syracuse-university.svg', 'Syracuse University']]

function Home({ open }: { open: Open }) {
  const [topic, setTopic] = useState(5)
  const [moreArticles, setMoreArticles] = useState(false)
  const selected = topics[topic]
  const selectedPeople = topic === 5 ? political : topicPeople[topic].map(i => featured[i])
  const articleCards = articles.map(([date, title, desc], i) => <article key={title} className={`relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-800 ${moreArticles ? 'min-w-0' : 'w-[85%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-3.5rem)/3)]'}`}>
    <Photo src={`blog-${i}`} alt="" className="aspect-video w-full object-cover"/><span className="absolute top-4 left-4 h-1 w-5 rounded-full bg-gold"/>
    <div className="p-4 md:px-5">
      <time className="text-xs font-bold tracking-widest text-amber-800 dark:text-gold">{date}</time>
      <h3 className="mt-1 line-clamp-2 text-lg leading-snug font-bold">{title}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-neutral-700 dark:text-neutral-200">{desc}</p>
      <div className="mt-1 text-right"><button className={`${goldButton} px-3`} onClick={() => open({ kind: 'article', index: i })}>Read more <Icon name="arrow"/></button></div>
    </div>
  </article>)
  return <main>
    <Hero open={open}/>
    <div className={`${wrap} pt-6 md:pt-10`}>
      <div className="overflow-hidden rounded-3xl border border-neutral-700 bg-neutral-900 px-5 py-5 text-white md:px-8 md:py-6">
        <div className="mb-4 flex items-center gap-3 text-xs font-medium tracking-[.32em] text-neutral-200 uppercase"><span className="h-px w-10 bg-gold"/>Trusted by leading brands</div>
        <div className="flex items-center justify-between gap-9 overflow-x-auto [scrollbar-width:none]" aria-label="Example client brands from the reference">{logos.map(([file, name]) => <Photo key={file} src={file} alt={name} eager className={`h-8 w-auto shrink-0 object-contain ${name === 'Electronic Arts' ? 'brightness-0 saturate-100 [filter:brightness(0)_saturate(100%)_invert(30%)_sepia(97%)_saturate(4800%)_hue-rotate(222deg)]' : ''}`}/>)}<div aria-hidden="true" className="w-1 shrink-0"/></div>
      </div>
    </div>
    <section className={`${wrap} py-6 md:py-10`} id="speakers">
      <div className={cream}>
        <h2 className="mb-2 text-[1.65rem] leading-tight font-bold tracking-tight text-[#b97507] md:text-[2rem] dark:text-gold">Your Guide to the World’s Greatest Speakers</h2>
        <p className="leading-relaxed text-neutral-700 dark:text-neutral-200">Explore a speaker network of thought leaders, authors, celebrities, and business experts. Find the right voice for your audience, from corporate events and conferences to galas and special occasions.</p>
        <div className="mt-8 md:mt-13">
          <Carousel label="featured speakers" className="gap-4 pb-5 md:gap-6 md:pb-8">
            {featured.map(p => <PersonCard key={p.name} p={p} className="w-[63%] max-w-[240px] shrink-0 sm:w-[29%] lg:w-[calc((100%-7rem)/5.25)]"/>)}
          </Carousel>
        </div>
      </div>
    </section>
    <section id="topics" className={`${darkWash} py-8 md:py-12`}>
      <div className={wrap}>
        <h2 className="mb-6 text-[2rem] leading-tight font-bold tracking-tight text-gold md:text-[2.2rem]">Popular Speaking Topics</h2>
        <div className="flex gap-1 overflow-x-auto [scrollbar-width:none]" aria-label="Speaking topics">
          {topics.map((t, index) => <button key={t} aria-pressed={index === topic} onClick={() => setTopic(index)} className={`min-h-11 flex-1 shrink-0 rounded-t-xl border px-2.5 text-sm font-semibold whitespace-nowrap ${index === topic ? 'border-gold bg-[#262016] text-gold' : 'border-white/40 bg-neutral-900 text-neutral-100 hover:bg-neutral-800'}`}>{t}</button>)}
        </div>
        <div className="grid auto-rows-[minmax(138px,auto)] gap-3 rounded-b-2xl bg-[#1b1b1b] p-3 shadow-xl md:grid-cols-3 md:gap-4 md:p-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-gold/40 bg-linear-to-br from-neutral-800 to-[#332d20] p-4 md:row-span-2">
            <Photo src={topic === 5 ? 'politics-world-issue-speakers' : `list-${[5, 1, 0, 6, 4][topic]}`} alt="" className="h-24 w-full rounded-xl object-cover"/>
            <h3 className="text-xl leading-tight font-bold">{selected}</h3>
            <p className="mb-2 line-clamp-3 text-sm leading-snug text-neutral-200">{topic === 5 ? 'Engage your audience with top politics and world issue speakers who offer thought-provoking, motivational keynotes on global affairs and current events.' : `Engage your audience with top ${selected.toLowerCase()} who bring experience, fresh perspectives, and memorable stories to your next event.`}</p>
            <a href={directoryLink(selected)} className={`${goldButton} mt-auto self-start px-4`}>Explore {selected} <Icon name="arrow"/></a>
          </div>
          {selectedPeople.map(p => <a key={p.name} href={talentLink(p.name)} className="group flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-neutral-200 bg-[#fdfdfd] p-3.5 text-slate-900 hover:border-gold hover:bg-amber-50">
            <Photo src={slug(p.name)} alt={p.name} className="aspect-square w-[30%] max-w-[112px] shrink-0 rounded-xl object-cover"/>
            <div className="min-w-0"><h3 className="mb-1 font-bold group-hover:underline">{p.name}</h3><p className="line-clamp-3 text-sm leading-relaxed text-slate-700">{p.desc}</p></div>
          </a>)}
        </div>
        <div className="mt-10 text-center md:mt-12"><a className={`${goldButton} ${shadow} px-8`} href={directoryLink(selected)}>More Speaker Recommendations <Icon name="arrow"/></a></div>
      </div>
    </section>
    <section id="lists" className={`${wrap} py-8 md:py-12`}>
      <div className={cream}>
        <h2 className="text-2xl leading-tight font-bold tracking-tight text-slate-900 md:text-4xl dark:text-white">Speaker Lists &amp; Collections</h2>
        <p className="mt-1.5 text-neutral-700 dark:text-neutral-200">A curated lineup of keynote speakers, panelists and guests for your next event.</p>
        <div className="mt-8 md:mt-10">
          <Carousel label="speaker collections" dots className="gap-4 p-1 pb-2 md:gap-5">
            {collections.map(([id, title, desc, filter]) => <a href={directoryLink(filter)} key={id} className="group flex w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-black/12 bg-white/25 hover:bg-white sm:w-[43%] lg:w-[calc((100%-3.75rem)/3.55)] dark:border-white/15 dark:bg-white/5">
              <Photo src={`list-${id}`} alt="" className="aspect-2/1 w-full object-cover"/>
              <div className="flex flex-1 flex-col gap-3 p-4 md:px-6 md:py-5"><h3 className="text-lg leading-snug font-bold md:text-xl">{title}</h3><p className="line-clamp-2 text-sm text-neutral-700 dark:text-neutral-200">{desc}</p><span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-amber-800 group-hover:underline dark:text-gold">View list <Icon name="arrow"/></span></div>
            </a>)}
          </Carousel>
        </div>
        <div className="text-center"><a href="/talent" className={`${goldButton} ${shadow}`}>View More Recommendations</a></div>
      </div>
    </section>
    <section id="about" className={`${wrap} py-8 md:py-12`}>
      <div className={`${darkWash} grid items-center gap-6 rounded-[26px] border border-white/5 px-5 py-8 text-center shadow-[0_18px_48px_#0006] sm:px-8 sm:py-10 lg:grid-cols-[0.45fr_1fr] lg:gap-10 lg:px-10 lg:py-12 lg:text-left`}>
        <div className="text-center"><Brand big/></div>
        <div className="space-y-4">
          <h2 className="text-xl leading-tight font-bold sm:text-2xl">Secure World-Class Speakers Who Inspire &amp; Elevate Your Next Event</h2>
          <p className="text-sm leading-relaxed text-neutral-200">Explore an extensive selection of speakers, talent, and thought leaders, including leading names in <a className="font-bold text-gold hover:underline" href={directoryLink('Business')}>business</a>, <a className="font-bold text-gold hover:underline" href={directoryLink('Politics')}>politics</a>, <a className="font-bold text-gold hover:underline" href={directoryLink('Sports')}>sports</a>, and more.</p>
          <p className="text-sm leading-relaxed text-neutral-200">From corporate events and virtual meetings to trade shows and campaigns, discover speakers who can bring your next event to life. Explore an example booking request to see what information you’ll need to plan your event.</p>
          <button className={`${goldButton} ${shadow} mt-4`} onClick={() => open({ kind: 'book' })}>Start Your Booking Request <Icon name="arrow"/></button>
        </div>
      </div>
    </section>
    <section id="insights" className={`${wrap} py-8 md:py-12`}>
      <div className="mb-6 space-y-2.5 lg:mb-8">
        <span className="inline-block rounded-full bg-neutral-950 px-3 py-1 text-xs font-bold text-gold uppercase shadow">Blog</span>
        <h2 className="text-2xl leading-tight font-semibold tracking-tight md:text-3xl">Latest Insights &amp; Success Stories</h2>
        <p className="max-w-2xl text-sm leading-relaxed text-neutral-700 dark:text-neutral-200">Stay updated with the latest trends in securing world-class speakers, event planning tips, and inspiring success stories.</p>
      </div>
      {moreArticles ? <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-7">{articleCards}</div> : <Carousel label="articles" className="gap-4 pb-2 md:gap-7">{articleCards}</Carousel>}
      <div className="mt-8 text-center md:mt-10"><button className={`${goldButton} ${shadow} px-8`} aria-expanded={moreArticles} onClick={() => setMoreArticles(!moreArticles)}>{moreArticles ? 'Show Fewer Articles' : 'Read More Articles'} <Icon name="arrow"/></button></div>
    </section>
  </main>
}

const bio = 'Elon Musk is a South African-American entrepreneur and inventor best known for inventing SpaceX and co-founding Tesla Motors and PayPal. He was born on June 28, 1971. He directed the development of the Tesla Roadster, the first electric automobile of the contemporary age, the Falcon 9/Dragon, a private rocket and spacecraft successor to the Space Shuttle, and PayPal, the Internet payment system. He is presently the Chairman of SolarCity, the CEO and Chief Designer of SpaceX, and the CEO and Product Architect of Tesla Motors. Musk graduated from The Wharton School with a bachelor’s degree in business and a second bachelor’s degree in physics from the University of Pennsylvania’s School of Arts and Sciences. In March 1999, Musk co-founded X.com, an online financial services and e-mail payment startup. A year later, X.com purchased Confinity, which ran an auction payment system equal in scale to X.com, particularly PayPal, in a 50/50 merger. Musk was a driving force behind the purchase, which was based on his belief in the nascent P2P (peer-to-peer) technology. Within X.com, Musk hoped the Confinity sub-brand would provide the required vehicle for incorporating and developing a person-to-person payment mechanism. Initially, the united firm was known as X.com, but in February 2001, X.com changed its legal name to PayPal Inc. Musk was a staunch defender behind the new PayPal’s concentration on a worldwide payment system and separation from X.com’s primary banking services.'
const relatedText = [
  'Business speakers help companies and organizations enhance their performance and drive positive change. Business keynotes inspire audiences and share strategies to lead successful ventures.',
  'Entrepreneur speakers are trailblazers who share real-world lessons on innovation, leadership and building successful businesses. These experts include startup founders, investors, CEOs and thought leaders.',
  'Technology has changed the world. Today, the tech industry is focused on social media, smartphone apps, and blockchain. Tech companies are also interested in augmented reality and virtual reality.',
  'Innovation speakers are forward-thinking experts who inspire new ideas and transformative change. They share insights on transforming industries and embracing new ways of thinking.',
]
const eventFormats = ['Corporate Appearances', 'Speaking Engagements', 'Virtual Events', 'Moderated Q&A Sessions', 'Fireside Chats', 'Meet-and-Greets']
type Booking = (title?: string) => void

function BookingButtons({ book, name, compact = false }: { book: Booking; name: string; compact?: boolean }) {
  const base = `flex min-h-11 items-center justify-center gap-2 px-4 text-center text-sm leading-tight font-bold ${compact ? 'rounded-full' : 'rounded-xl'}`
  return <div className={compact ? 'flex flex-wrap justify-center gap-3' : 'grid grid-cols-2 gap-3'}>
    <button className={`${base} bg-neutral-950 text-white shadow-[0_4px_14px_#ebac2b45] hover:bg-neutral-800 ${compact ? '' : 'col-span-2'}`} onClick={() => book()}><Icon name="calendar"/>{compact ? 'Book Now' : `Book ${name} Now`}</button>
    <button className={`${base} bg-gold text-neutral-950 hover:bg-[#f8bf48]`} onClick={() => book('Check Availability')}><Icon name="bolt"/>Check Availability</button>
    {!compact && <a className={`${base} bg-gold text-neutral-950 hover:bg-[#f8bf48]`} href={tel}><Icon name="phone"/>Call Direct</a>}
  </div>
}

function FAQ({ p }: { p: Person }) {
  const [tab, setTab] = useState(0)
  const [active, setActive] = useState(-1)
  const n = p.name
  const groups = [[
    [`Can I book a Meet and Greet with ${n}?`, 'Meet-and-greet options depend on the speaker’s schedule and the event format. Ask about this option when preparing a booking request.'],
    [`How do I book ${n} as a keynote speaker for my event?`, 'A booking inquiry typically includes your event date, location, audience size, and budget. Use the demo form to preview the process.'],
    [`Can I hire ${n} for a private or corporate event?`, 'Private and corporate appearances depend on the speaker’s availability and the proposed event.'],
    [`What topics does ${n} speak about?`, `Common speaking categories include ${p.cats.join(', ')}.`],
    [`Where does ${n} travel from for speaking engagements?`, p.from ? `The reference profile lists ${p.from} as the departure location. Travel arrangements vary by event.` : 'Departure locations depend on the speaker’s schedule.'],
    [`How far in advance should I book ${n}?`, 'Plan several months ahead when possible, particularly for large events or dates with limited flexibility.'],
    [`How can I contact ${n} about speaking at my event?`, 'Use the booking button to see what information a speaking inquiry normally includes. This demonstration does not contact the speaker.'],
    [`Can ${n} tailor the speech to our audience or theme?`, 'Many speakers can adjust their presentation to suit the audience, event goals, and theme.'],
    [`Will ${n} do Q&A sessions or panels after the keynote?`, 'Panels and Q&A sessions can be discussed as part of the event format.'],
    [`How long is a typical keynote speech by ${n}?`, 'A keynote often runs 45 to 60 minutes, with optional time for questions or a moderated discussion.'],
    [`Can I book ${n} for multiple appearances or a speaker tour?`, 'Multi-event appearances may be arranged subject to scheduling and agreement.'],
  ], [
    [`How much does it cost to book ${n}?`, `The reference lists a speaking fee of ${p.fee}. This is illustrative, not a quote.`],
    [`What affects the speaking fee for ${n}?`, 'Event type, location, speaking format, and appearance length can all affect fees.'],
    ['Are travel and accommodation included in the speaking fee?', 'Travel and accommodation may be separate from the keynote fee.'],
  ], [
    [`Can ${n} speak at a virtual event?`, 'Virtual appearances depend on the event format and speaker availability.'],
  ]]
  return <section id="faq" className="bg-[#f6f7f8] pt-8 pb-12 md:pb-16 dark:bg-neutral-900">
    <div className={`${wrap} !max-w-[1088px]`}>
      <span className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-4 py-2 text-xs font-bold tracking-wider text-gold shadow-lg"><Icon name="bolt" className="size-3"/>FAQS</span>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 md:text-4xl dark:text-white">Frequently Asked Questions About Booking {n}</h2>
      <p className="mt-2 text-sm text-slate-700 dark:text-neutral-200">Get quick answers on booking, speaking fees, and virtual event options for {n}.</p>
      <div className="mt-6 grid gap-2 rounded-2xl bg-white p-3 shadow-[0_12px_48px_#0001] sm:grid-cols-3 dark:bg-neutral-800">
        {(['Speaker Booking', 'Speaking Fee', 'Virtual Events'] as const).map((name, i) => <button key={name} aria-pressed={tab === i} onClick={() => { setTab(i); setActive(-1) }} className={`flex min-h-11 items-center justify-center gap-2 rounded-xl border border-gold px-2 text-sm font-semibold ${tab === i ? 'bg-gold text-neutral-950' : 'text-amber-800 dark:text-gold'}`}><Icon name={(['bolt', 'pin', 'calendar'] as const)[i]}/>{name}</button>)}
      </div>
      <div className="mt-6 space-y-4">{groups[tab].map(([question, answer], i) => <div key={question} className="rounded-xl bg-white text-slate-900 shadow-[0_12px_48px_#0001] dark:bg-neutral-800 dark:text-white"><button aria-expanded={active === i} aria-controls={`answer-${i}`} onClick={() => setActive(active === i ? -1 : i)} className="flex min-h-16 w-full items-center justify-between gap-4 rounded-xl px-5 text-left text-sm font-bold md:text-base">{question}<Icon name="down" className={`size-4 text-amber-800 dark:text-gold ${active === i ? 'rotate-180' : ''}`}/></button><p hidden={active !== i} id={`answer-${i}`} className="px-5 pb-5 text-sm leading-relaxed text-slate-700 dark:text-neutral-200">{answer}</p></div>)}</div>
    </div>
  </section>
}

function Profile({ p, open }: { p: Person; open: Open }) {
  const [expanded, setExpanded] = useState(false)
  const book: Booking = title => open({ kind: 'book', name: p.name, title })
  const isElon = p === elon
  const name = p.name
  const recs = isElon ? similar : [elon, ...featured.filter(x => x !== p), ...similar].slice(0, 6)
  return <main className="bg-[#f7f7f7] dark:bg-neutral-950">
    <div className="border-b border-black/5 bg-white dark:bg-neutral-900">
      <nav aria-label="Breadcrumb" className={`${wrap} flex min-h-12 flex-wrap items-center gap-2 text-sm text-slate-800 dark:text-neutral-200`}><a href="/" className="text-amber-800 dark:text-gold">Home</a><span>/</span><a className="text-amber-800 dark:text-gold" href="/talent">Speakers</a><span>/</span><span aria-current="page">{name}</span></nav>
    </div>
    <div className={`${wrap} pb-8 md:pb-14`}>
      <div className="mx-auto grid max-w-6xl gap-6 bg-white px-4 py-8 sm:px-8 md:grid-cols-[.75fr_1fr] md:items-center md:gap-10 md:py-12 dark:bg-neutral-900">
        <div>
          <div className="relative overflow-hidden rounded-xl border border-black/10 bg-neutral-200"><Photo src={slug(name)} className="aspect-4/5 w-full object-cover object-top" alt={name} eager/><span className="absolute top-2 right-3 rounded-full bg-emerald-700 px-2 py-0.5 text-xs font-semibold text-white">● Available</span></div>
          <div className="px-3 pt-3 text-sm text-slate-700 dark:text-neutral-200"><p>Need help booking {name}?</p><div className="mt-1 flex flex-wrap gap-x-2 gap-y-1"><a className="font-semibold hover:underline" href={tel}>☎ Call: {phone}</a><a className="font-semibold break-all hover:underline" href={`mailto:${email}`}>✉ Email: {email}</a></div></div>
        </div>
        <div className="space-y-5">
          <div><h1 className="text-4xl leading-tight font-bold tracking-tight text-[#b36d00] lg:text-5xl dark:text-gold">{name}</h1><p className="text-xl leading-tight font-bold md:text-2xl">Speaker and Booking Agent Information</p><p className="mt-1 text-sm text-slate-700 dark:text-neutral-200">{p.desc}</p></div>
          <div className="grid gap-3 sm:grid-cols-2">
            <a href="#fees" className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-neutral-950"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold font-bold">$</span><span className="min-w-0 text-sm"><span className="block text-neutral-700">Speaking Fee</span><strong className="underline">{p.fee}</strong></span></a>
            <a href={directoryLink(p.from || 'Speakers')} className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-emerald-700 text-white"><Icon name="pin"/></span><span className="text-sm"><span className="block text-emerald-900">Travels From</span><strong className="underline">{p.from || 'On Request'}</strong></span></a>
          </div>
          <div><h2 className="mb-1 text-sm font-semibold text-slate-800 dark:text-neutral-100">Speaking Categories</h2><div className="flex flex-wrap gap-x-2">{p.cats.map(c => <a key={c} href={directoryLink(c)} className="inline-flex min-h-10 items-center text-sm font-medium text-amber-900 hover:underline"><span className="rounded-full bg-amber-100 px-3 py-1">{c}</span></a>)}</div></div>
          <div><h2 className="mb-2 text-sm font-semibold text-slate-800 dark:text-neutral-100">Available for:</h2><ul className="grid gap-x-3 gap-y-2 sm:grid-cols-2">{eventFormats.map(format => <li key={format} className="flex items-center gap-2 text-sm text-slate-700 dark:text-neutral-200"><Icon name="check" className="size-4 text-emerald-700 dark:text-emerald-300"/>{format}</li>)}</ul></div>
          <BookingButtons name={name} book={book}/>
        </div>
      </div>
      <div className="mt-6 space-y-4 rounded-3xl bg-white p-5 text-[15px] leading-relaxed text-slate-800 shadow-[0_16px_60px_#00000014] md:p-8 md:text-base dark:bg-neutral-900 dark:text-neutral-200">
        <p>{isElon ? bio : `${name} — ${p.desc}. Explore this profile for speaking topics, example fee information, and a preview of the booking inquiry process.`}</p>
        <p>{`${name}’s speaking fee ${isElon ? 'typically starts at' : 'is listed as'} ${p.fee}. This range covers keynote appearances at conferences, corporate gatherings, universities, and special events. Hosting ${isElon ? 'him' : 'a speaker'} in person allows audiences to experience insights firsthand.`}</p>
        {expanded && <p id="expanded-bio">Virtual appearances, travel, and final speaking fees vary depending on the event itinerary, audience, and format. Figures shown here are examples from the reference and are not a quote or confirmation.</p>}
        <p className="pt-3 text-sm"><button className="min-h-11 font-bold text-amber-800 underline dark:text-gold" onClick={() => book('Contact a Speaker Booking Agent')}>Contact a Speaker Booking Agent</button> to inquire about {name} speaker booking, speaking fee details, and availability.</p>
        <button className="flex min-h-11 items-center gap-1 text-sm font-semibold text-amber-800 dark:text-gold" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}><Icon name="down" className={`size-3 ${expanded ? 'rotate-180' : ''}`}/>{expanded ? 'Show Less' : 'Read Full Biography'}</button>
      </div>
    </div>
    <section id="fees" className={`${darkWash} py-8 md:py-12`}>
      <div className={wrap}><h2 className="mb-4 text-xl font-bold md:text-2xl">{name} Appearance Fee &amp; Speaker Booking Contact Info</h2><p className="text-sm leading-relaxed text-neutral-200 md:text-base">Looking to book {name} for your next event? As a {p.desc}, {name} brings a powerful story and engaging presence to corporate events, conferences, leadership programs, charity galas, and special appearances. The speaking fee for {name} typically falls within the {p.fee} range, depending on factors such as event location, type, and duration. To preview the inquiry process, <button onClick={() => book()} className="min-h-11 font-bold text-gold underline">start a booking request</button>.</p></div>
    </section>
    <FAQ p={p}/>
    <section className={`${darkWash} py-8 md:py-12`}>
      <div className={`${wrap} !max-w-[1216px]`}>
        <h2 className="mb-6 text-xl font-bold md:text-2xl">Similar Speakers You Might Like</h2>
        <Carousel label="similar speakers" gold className="gap-4 md:gap-8">
          {recs.map(rec => <article key={rec.name} className="flex w-[72%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-amber-100/50 bg-white text-neutral-900 sm:w-[43%] lg:w-[calc((100%-6rem)/4)]">
            <a href={talentLink(rec.name)}><Photo src={slug(rec.name)} alt={rec.name} className="aspect-square w-full object-cover"/></a>
            <div className="flex flex-1 flex-col gap-2 p-3"><a className="font-bold tracking-wide uppercase hover:underline" href={talentLink(rec.name)}>{rec.name}</a><p className="line-clamp-2 text-sm leading-tight">{rec.desc}</p><p className="text-sm leading-tight text-amber-800">{rec.cats.slice(0, 3).join(' | ')}</p><div className="text-sm">Speaking Fee: <span className="text-amber-800">{rec.fee}</span></div><div className="mb-2 text-sm">Travels From: {rec.from ?? 'On Request'}</div><a href={talentLink(rec.name)} className={`${goldButton} mt-auto`}>View Profile</a><button className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-neutral-950 text-sm font-bold text-white" onClick={() => open({ kind: 'book', name: rec.name })}>Book Now <Icon name="arrow"/></button></div>
          </article>)}
        </Carousel>
      </div>
    </section>
    <section id="categories" className={`${darkWash} border-t border-white/5 py-8 md:py-12`}>
      <div className={wrap}><div className="mb-6 flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold md:text-2xl">Explore Related Categories</h2><a href="/#topics" className="inline-flex min-h-11 items-center rounded-full border border-gold/60 px-5 text-sm font-semibold text-gold">Browse categories</a></div>
        <Carousel label="related categories" gold className="gap-4">
          {relatedCats.map((cat, i) => <a href={directoryLink(cat)} key={cat} className="group w-[84%] shrink-0 snap-start rounded-2xl border border-white/10 border-t-[5px] border-t-gold bg-white/5 p-5 sm:w-[46%] lg:w-[calc((100%-2rem)/3)]"><h3 className="mb-3 text-lg font-bold">{cat}</h3><p className="line-clamp-4 text-sm leading-snug text-neutral-200">{relatedText[i]}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold group-hover:underline">View speakers <Icon name="arrow"/></span></a>)}
        </Carousel>
      </div>
    </section>
    <section className="bg-white py-8 md:py-12 dark:bg-neutral-900">
      <div className={wrap}><div className="mx-auto max-w-4xl rounded-2xl border border-amber-200/60 bg-[#fff5e1] p-6 text-neutral-900 lg:p-8"><span className="text-xs font-bold tracking-wide text-amber-800 uppercase">Booking disclaimer</span><h2 className="mt-2 mb-2 text-lg font-semibold lg:text-xl">Important booking information for {name}</h2><p className="text-sm leading-relaxed text-neutral-700 md:text-base">Keynote Booking is an independent demonstration and does not represent {name} or accept real booking requests. Fees and availability are illustrative and are not confirmed by the speaker or their representatives. <button className="min-h-11 font-bold text-amber-800 hover:underline" onClick={() => open({ kind: 'info', title: 'Booking Disclaimer', text: 'This is an independent demonstration. We do not represent any of the featured speakers, and nothing entered in the demo is sent to a booking agent.' })}>Read full disclaimer.</button></p></div></div>
    </section>
    <section className="bg-linear-to-r from-[#e7a81b] to-[#e4a329] py-8 md:py-10">
      <div className={wrap}><div className="mx-auto max-w-4xl space-y-4 rounded-2xl border border-amber-100 bg-paper p-6 text-center text-slate-900 shadow-[0_24px_50px_#0003] lg:p-8"><div className="mx-auto h-1.5 w-16 rounded-full bg-gold"/><h2 className="text-2xl font-semibold sm:text-3xl">Ready to book {name}?</h2><p className="text-sm text-slate-700 md:text-base">Preview a booking request to explore availability, fees, and event details.</p><BookingButtons compact name={name} book={book}/><div className="flex flex-wrap justify-center gap-x-4 text-sm text-slate-700"><a className="flex min-h-11 items-center gap-2" href={tel}><Icon name="phone"/>{phone}</a><a className="flex min-h-11 items-center gap-2 break-all" href={`mailto:${email}`}>{email}</a></div></div></div>
    </section>
  </main>
}

function matches(query: string, p: Person) {
  const q = query.trim().toLowerCase().replace(/speakers?/g, '').trim()
  if (q === 'diversity') return [featured[0], featured[3], featured[4], featured[5], ...political].includes(p)
  if (q === 'professional') return true
  return `${p.name} ${p.desc} ${p.cats.join(' ')} ${p.fee} ${p.from ?? ''}`.toLowerCase().includes(q)
}

function Directory() {
  const [query, setQuery] = useState(new URLSearchParams(location.search).get('q') ?? '')
  const people = allPeople.filter(p => matches(query, p))
  return <main className={`${wrap} py-10`}>
    <a href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-amber-800 dark:text-gold"><Icon name="left"/>Home</a>
    <div className={cream}><h1 className="text-4xl font-bold tracking-tight">Find a Speaker</h1><p className="mt-2 text-neutral-700 dark:text-neutral-200">Browse keynote speakers by name, topic, or expertise.</p><label className="mt-5 flex max-w-xl items-center gap-3 rounded-xl border border-neutral-400 bg-white px-4 text-neutral-900"><Icon name="search"/><span className="sr-only">Search speakers</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search speakers" className="min-h-12 min-w-0 flex-1 bg-transparent text-base"/></label>
      <div className="mt-3 flex flex-wrap gap-2">{topics.map(t => <button className={`min-h-11 rounded-full border border-amber-700 px-3 text-sm font-semibold ${t === query ? 'bg-gold text-neutral-950' : 'text-amber-900 dark:text-gold'}`} aria-pressed={t === query} key={t} onClick={() => setQuery(t === query ? '' : t)}>{t}</button>)}</div>
    </div>
    <p className="my-6 text-sm font-semibold" aria-live="polite">{people.length} {people.length === 1 ? 'speaker' : 'speakers'} found</p>
    {people.length ? <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">{people.map(p => <PersonCard p={p} key={p.name}/>)}</div> : <div className="rounded-xl border border-neutral-300 p-6"><p>No speakers match your search.</p><button onClick={() => setQuery('')} className={`${goldButton} mt-3`}>Clear Search</button></div>}
  </main>
}

function Footer({ open }: { open: Open }) {
  return <footer className="border-t border-neutral-800 bg-[#171717] text-white [background-image:radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:36px_36px]">
    <div className={`${wrap} grid grid-cols-2 gap-x-5 gap-y-7 py-10 md:grid-cols-[2fr_1fr_1fr_1fr_0.68fr] md:gap-8 md:py-16`}>
      <div className="col-span-2 space-y-4 md:col-span-1"><Brand muted big/><p className="max-w-sm text-sm leading-relaxed text-neutral-300">Keynote Booking is an independent demonstration of a speakers bureau. It is not affiliated with the reference website or the speakers shown.</p><div className="space-y-1"><a href={tel} className="flex min-h-11 items-center gap-3 font-bold"><span className="grid size-8 place-items-center rounded-full bg-gold/15 text-gold"><Icon name="phone"/></span>{phone}</a><a href={`mailto:${email}`} className="flex min-h-11 items-center gap-3 text-sm break-all"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold/15 text-gold"><Icon name="mail"/></span>{email}</a></div>
        <div className="flex flex-wrap gap-2">{[['Facebook', 'f'], ['X', '𝕏'], ['Instagram', '◎'], ['LinkedIn', 'in']].map(([label, glyph]) => <button aria-label={label} onClick={() => open({ kind: 'info', title: label, text: 'Social profiles are not connected in this independent demonstration.' })} className="grid size-11 place-items-center rounded-lg bg-white/8 font-bold hover:bg-white/15" key={label}>{glyph}</button>)}</div>
      </div>
      <div><h2 className="mb-3 text-sm font-bold">Speaker Topics</h2><ul>{[2, 0, 1, 3, 4, 5].map(i => <li key={i}><a href={directoryLink(topics[i])} className="flex min-h-11 items-center py-1 text-sm leading-snug text-neutral-300 hover:text-gold">Best {i === 1 ? 'Diversity & Inclusion Speakers' : topics[i]}</a></li>)}</ul></div>
      <div><h2 className="mb-3 text-sm font-bold">Find Speakers</h2><ul>{[['All Speakers', '/talent'], ['By Location', directoryLink('Texas')], ['By Budget', directoryLink('$50,000')], ['Speaker Lists', '/#lists']].map(([l, href]) => <li key={l}><a href={href} className="flex min-h-11 items-center text-sm text-neutral-300 hover:text-gold">{l}</a></li>)}<li><button className="min-h-11 text-left text-sm text-neutral-300 hover:text-gold" onClick={() => open({ kind: 'book' })}>Book a Speaker</button></li></ul></div>
      <div><h2 className="mb-3 text-sm font-bold">Resources</h2><ul>{[['Blog', '/#insights'], ['Event Guide', '/#insights'], ['FAQ', '/talent/elon-musk#faq'], ['About Us', '/#about']].map(([l, href]) => <li key={l}><a href={href} className="flex min-h-11 items-center text-sm text-neutral-300 hover:text-gold">{l}</a></li>)}<li><button className="min-h-11 text-left text-sm text-neutral-300 hover:text-gold" onClick={() => open(recentInfo)}>Recent Bookings</button></li></ul></div>
    </div>
    <div className="border-t border-white/10"><div className={`${wrap} flex min-h-20 flex-wrap items-center gap-x-6 gap-y-1 py-3 text-sm text-neutral-300`}><p>© {new Date().getFullYear()} Keynote Booking. Independent demonstration.</p>{['Privacy Policy', 'Terms of Service'].map(title => <button key={title} className="min-h-11 hover:text-gold" onClick={() => open({ kind: 'info', title, text: 'This website is an independent frontend demonstration. Form submissions are not sent or stored, and this website does not provide booking services.' })}>{title}</button>)}</div></div>
  </footer>
}

function Modal({ state, close }: { state: NonNullable<ModalState>; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [sent, setSent] = useState(false)
  const people = allPeople.filter(p => matches(query, p))
  useEffect(() => {
    const el = ref.current
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    el?.showModal()
    document.body.style.overflow = 'hidden'
    return () => { el?.close(); document.body.style.overflow = overflow; previous?.focus() }
  }, [])
  const searchSubmit = (e: FormEvent) => { e.preventDefault(); location.href = directoryLink(query) }
  const title = state.kind === 'search' ? 'Find Your Perfect Speaker' : state.kind === 'book' ? state.title ?? 'Start Your Booking Request' : state.kind === 'article' ? articles[state.index][1] : state.title
  return <dialog ref={ref} aria-labelledby="dialog-label" onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === ref.current) close() }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl bg-white p-0 text-neutral-900 shadow-2xl backdrop:bg-black/70 dark:bg-neutral-900 dark:text-white">
    <div className="p-5 sm:p-7">
      <div className="mb-4 flex items-start justify-between gap-3"><h2 id="dialog-label" className="pt-2 text-2xl leading-tight font-bold">{title}</h2><button aria-label="Close dialog" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-full bg-neutral-100 text-neutral-900 hover:bg-neutral-200"><Icon name="x" className="size-5"/></button></div>
      {state.kind === 'search' && <>
        <form className="flex gap-2" onSubmit={searchSubmit}><label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-neutral-500 px-3"><Icon name="search"/><span className="sr-only">Search by name or topic</span><input autoFocus placeholder="Search by name or topic…" value={query} onChange={e => setQuery(e.target.value)} className="min-h-11 min-w-0 flex-1 text-base"/></label><button className={goldButton}>Search</button></form>
        <p className="mt-5 mb-2 text-sm font-semibold" aria-live="polite">{query ? `${people.length} matching speakers` : 'Suggested speakers'}</p>
        <div className="grid gap-1">{(query ? people : [elon, ...featured]).slice(0, 5).map(p => <a className="flex min-h-14 items-center gap-3 rounded-lg p-2 hover:bg-amber-50 dark:hover:bg-neutral-800" href={talentLink(p.name)} key={p.name}><Photo src={slug(p.name)} className="size-10 rounded-lg object-cover object-top"/><span className="min-w-0 flex-1"><strong className="block">{p.name}</strong><span className="line-clamp-1 text-sm text-neutral-700 dark:text-neutral-200">{p.desc}</span></span><Icon name="arrow"/></a>)}</div>
        {!people.length && <p className="text-sm">No results. Try a different name or topic.</p>}
        <a href={directoryLink(query)} className={`${goldButton} mt-4`}>Browse All Results <Icon name="arrow"/></a>
      </>}
      {state.kind === 'book' && (sent ? <div role="status" className="space-y-3 rounded-xl bg-amber-50 p-5 text-neutral-900"><h3 className="text-lg font-bold">Demo request completed</h3><p>No message was sent and no information was saved. This site does not accept real bookings.</p><button onClick={close} className={goldButton}>Done</button></div> :
        <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="grid gap-4 sm:grid-cols-2">
          <p className="text-sm text-neutral-700 sm:col-span-2 dark:text-neutral-200">This is a demo form. Information entered here isn’t sent or saved.</p>
          {([['Full name', 'text', 'name'], ['Work email', 'email', 'email'], ['Organization', 'text', 'organization'], ['Event date', 'date', 'off'], ['Speaker of interest', 'text', 'off'], ['Event location', 'text', 'off']] as const).map(([label, type, auto], i) => <label className="grid min-w-0 gap-1 text-sm font-semibold" key={label}>{label}<input type={type} autoComplete={auto} defaultValue={i === 4 ? state.name : undefined} required={i < 2} className="min-h-11 w-full rounded-lg border border-neutral-500 px-3 text-base"/></label>)}
          <label className="grid gap-1 text-sm font-semibold sm:col-span-2">Event details<textarea rows={3} className="w-full rounded-lg border border-neutral-500 px-3 py-2 text-base" placeholder="Audience, budget, or event format"/></label>
          <div className="sm:col-span-2"><button type="submit" className={goldButton}>Preview Booking Request <Icon name="arrow"/></button></div>
        </form>)}
      {state.kind === 'article' && <><Photo src={`blog-${state.index}`} className="mb-4 aspect-video w-full rounded-xl object-cover"/><p className="mb-2 text-xs font-bold tracking-wide text-amber-800 dark:text-gold">{articles[state.index][0]}</p><p className="leading-relaxed">{articles[state.index][2]}</p></>}
      {state.kind === 'info' && <p className="leading-relaxed">{state.text}</p>}
    </div>
  </dialog>
}

export default function App() {
  const [modal, setModal] = useState<ModalState>(null)
  const [dark, setDark] = useState(false)
  const [help, setHelp] = useState(true)
  const path = location.pathname.replace(/\/$/, '')
  const profile = path.startsWith('/talent/') ? allPeople.find(p => slug(p.name) === path.split('/')[2]) : undefined
  const directory = path === '/talent' || (path.startsWith('/talent/') && !profile)
  useEffect(() => {
    document.title = `${profile ? `${profile.name} | Speaker and Booking Information` : directory ? 'Find a Speaker' : 'Book a Keynote Speaker'} | Keynote Booking Demo`
    if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView())
  }, [directory, profile])
  return <div data-theme={dark ? 'dark' : 'light'} className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-white">
    <Header open={setModal} dark={dark} toggle={() => setDark(!dark)}/>
    {profile ? <Profile p={profile} open={setModal}/> : directory ? <Directory/> : <Home open={setModal}/>}
    <Footer open={setModal}/>
    <div className="fixed right-4 bottom-4 z-20 sm:right-5 sm:bottom-5">
      {help && <span className="pointer-events-none absolute right-2 bottom-[calc(100%+.55rem)] w-32 rounded-xl bg-[#171717] px-3 py-2 text-xs leading-tight font-semibold text-white shadow-lg">Need help finding speakers?</span>}
      <button className={`${goldButton} shadow-[0_6px_28px_#df99068c]`} onClick={() => setModal({ kind: 'book', name: profile?.name, title: 'Inquire Now' })}><Icon name="chat"/>Inquire Now</button>
      {help && <button className="absolute -top-4 -left-4 grid size-11 place-items-center" onClick={() => setHelp(false)} aria-label="Dismiss help tip"><span className="grid size-6 place-items-center rounded-full bg-white text-neutral-900 shadow"><Icon name="x" className="size-3"/></span></button>}
    </div>
    {modal && <Modal state={modal} close={() => setModal(null)}/>}
  </div>
}
