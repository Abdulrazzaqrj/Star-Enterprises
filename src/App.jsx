import { useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { Menu, X, MessageCircle, Check } from 'lucide-react'
import { lifts, company, waLink } from './data'

const links = [['#lifts','Lifts'],['#why','Why us'],['#enquiry','Quotation'],['#contact','Contact']]
const gold = 'bg-gold text-ink font-semibold px-6 py-3 inline-block'
const line = 'border border-gold text-gold px-6 py-3 inline-block'
const wrap = 'mx-auto max-w-6xl px-5'

function Nav() {
  const [open, set] = useState(false)
  return <header className="sticky top-0 z-20 bg-ink text-white">
    <div className={`${wrap} flex h-16 items-center justify-between`}>
      <a href="#top" className="flex items-center gap-2 text-2xl"><img src="/logo.png" alt="" className="h-12 w-auto"/><span className="brand">{company.name}</span></a>
      <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => set(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col gap-4 bg-ink p-5 md:static md:flex md:flex-row md:p-0`}>
        {links.map(([h,t]) => <a key={h} href={h} onClick={() => set(false)}>{t}</a>)}
        <a href={`tel:+91${company.phone}`} className="text-gold">{company.phone}</a>
      </nav>
    </div>
  </header>
}

const services = ['Design','Manufacture','Install','Maintain']
const doors = [['door-auto','Auto Door'],['door-swing','Swing Door'],['door-slide','Slide Doors']]

// Hero laid out like the business card; two lift doors slide open over it.
function Hero() {
  const door = side => <motion.div aria-hidden initial={{ x: 0 }} animate={{ x: side==='left' ? '-100%' : '100%' }}
    transition={{ duration: 1.6, delay: .3, ease: 'easeInOut' }}
    className={`absolute inset-y-0 ${side === 'left' ? 'left-0' : 'right-0'} z-10 w-1/2 border-x border-gold bg-ink`} />
  return <section id="top" className="relative overflow-hidden bg-ink text-white lg:grid lg:grid-cols-[2fr_3fr]">
    <div className="hero-photo"><img src="/images/hero.jpg" alt="Lift with open doors and a steel cabin" className="h-full w-full object-cover" /></div>
    <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
      <img src="/logo.png" alt="" className="h-24 w-auto"/>
      <h1 className="brand mt-2 text-5xl md:text-7xl">{company.name}</h1>
      <p className="mt-2 font-display text-2xl italic md:text-3xl">Elevating Your World</p>
      <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm uppercase tracking-widest text-gold">{services.map(t => <li key={t}>{t}</li>)}</ul>
      <p className="mt-8 rounded-full bg-gold px-8 py-2 font-semibold text-ink">All Types of Lifts</p>
      <ul className="mt-5 grid w-full max-w-lg grid-cols-3 gap-4">{doors.map(([f,t]) => <li key={f}>
        <img src={`/images/${f}.jpg`} alt="" className="aspect-[4/3] w-full rounded-lg border-2 border-gold object-cover"/>
        <p className="mt-2 text-sm font-semibold text-gold">{t}</p></li>)}</ul>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a className={gold} href="#enquiry">Get Free Quotation</a>
        <a className={line} href={`tel:+91${company.phone}`}>Call {company.phone}</a>
        <a className={line} href={waLink()} target="_blank" rel="noreferrer">Contact on WhatsApp</a>
      </div>
    </div>
    {door('left')}{door('right')}
  </section>
}

function Card({ lift }) {
  const [more, set] = useState(false)
  const [broken, setBroken] = useState(false)
  return <article className="border border-neutral-200 bg-white">
    <div className={`h-64 ${lift.id === 'traction' ? 'bg-white' : 'bg-neutral-900'}`}>
      {!broken && <img src={lift.image} alt={lift.name} loading="lazy" onError={() => setBroken(true)} className={`h-full w-full ${lift.id === 'traction' ? 'object-contain' : 'object-cover'}`} />}
    </div>
    <div className="p-5">
      <h3 className="text-xl">{lift.name}</h3>
      <p className="mt-2 text-sm text-neutral-600">{lift.text}</p>
      {more && <ul className="mt-3 text-sm">{lift.features.map(f => <li key={f} className="flex gap-2"><Check size={16} className="text-gold"/>{f}</li>)}</ul>}
      <div className="mt-4 flex items-center justify-between text-sm">
        <button className="underline" aria-expanded={more} onClick={() => set(!more)}>{more ? 'Hide details' : 'View Details'}</button>
        <a className="bg-ink px-4 py-2 text-gold" href={waLink(`I would like a quotation for ${lift.name}.`)} target="_blank" rel="noreferrer">Request Quotation</a>
      </div>
    </div>
  </article>
}

const why = ['Customized Lift Solutions','Professional Installation','Space-Efficient Designs','Modern Elevator Technology','Customer-Focused Service','Residential and Commercial Solutions']

export default function App() {
  return <MotionConfig reducedMotion="user">
    <Nav/><main><Hero/>
    <section id="lifts" className="bg-mist py-16"><div className={wrap}>
      <h2 className="text-3xl">Lift categories</h2>
      <div className="mt-8 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">{lifts.map(l => <Card key={l.id} lift={l}/>)}</div>
    </div></section>
    <section id="why" className={`${wrap} py-16`}>
      <h2 className="text-3xl">Why choose us</h2>
      <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">{why.map(w => <li key={w} className="border-b border-gold/40 py-4">{w}</li>)}</ul>
    </section>
    <section id="enquiry" className="bg-ink py-16 text-white"><div className={wrap}>
      <h2 className="text-3xl">Request a quotation</h2>
      <p className="my-5 text-neutral-300">Send us your building and lift details on WhatsApp.</p>
      <a className={gold} href={waLink()} target="_blank" rel="noreferrer">Message us</a>
    </div></section></main>
    <footer id="contact" className="border-t border-gold bg-ink py-10 text-sm text-neutral-400"><div className={wrap}>
      <img src="/logo.png" alt="" className="mb-3 h-20 w-auto"/><p className="brand text-2xl">{company.name}</p>
      <p className="mt-2">{company.address}</p><p>Phone: <a href={`tel:+91${company.phone}`} className="text-gold">{company.phone}</a></p><p>GSTIN: {company.gstin}</p>
    </div></footer>
    <a href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-30 rounded-full bg-green-600 p-4 text-white shadow-lg"><MessageCircle/></a>
  </MotionConfig>
}