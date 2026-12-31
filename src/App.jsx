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
      <a href="#top" className="flex items-center gap-2 font-display text-xl text-gold"><img src="/logo.png" alt="" className="h-12 w-auto"/>{company.name}</a>
      <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => set(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col gap-4 bg-ink p-5 md:static md:flex md:flex-row md:p-0`}>
        {links.map(([h,t]) => <a key={h} href={h} onClick={() => set(false)}>{t}</a>)}
      </nav>
    </div>
  </header>
}

// Hero signature: two lift doors slide open over the photo.
function Hero() {
  const door = side => <motion.div aria-hidden initial={{ x: 0 }} animate={{ x: side==='left' ? '-100%' : '100%' }}
    transition={{ duration: 1.6, delay: .3, ease: 'easeInOut' }}
    className={`absolute inset-y-0 ${side === 'left' ? 'left-0' : 'right-0'} w-1/2 border-x border-gold bg-ink`} />
  return <section id="top" className="relative overflow-hidden bg-ink text-white">
    <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: 'url(/images/hero.jpg)' }} />
    <div className={`${wrap} relative py-24 md:py-40`}>
      <h1 className="max-w-3xl text-4xl leading-tight md:text-6xl">Elevating Your Home. Enhancing Your Lifestyle.</h1>
      <p className="mt-5 max-w-xl text-neutral-300">Premium Home Lifts and Building Elevators Designed for Comfort, Safety and Style.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a className={gold} href="#enquiry">Get Free Quotation</a>
        <a className={line} href="#lifts">Explore Our Lifts</a>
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
      <img src="/logo.png" alt="" className="mb-3 h-20 w-auto"/><p className="font-display text-xl text-gold">{company.name}</p>
      <p className="mt-2">{company.address}</p><p>GSTIN: {company.gstin}</p>
    </div></footer>
    <a href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-30 rounded-full bg-green-600 p-4 text-white shadow-lg"><MessageCircle/></a>
  </MotionConfig>
}