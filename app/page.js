import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PastureScene from '@/components/PastureScene'
import Link from 'next/link'

const products = [
  {
    name: 'Classic Set Curd',
    desc: 'Thick, tangy, set in clay pots for that authentic earthy note.',
    weight: '200g / 400g / 1kg',
  },
  {
    name: 'Thayir Cup',
    desc: 'Grab-and-go single serve, creamy and mildly sweet.',
    weight: '90g',
  },
  {
    name: 'Probiotic Curd',
    desc: 'Extra culture strains for a gut-friendly everyday bowl.',
    weight: '400g',
  },
  {
    name: 'Curd for Catering',
    desc: 'Bulk packs for kitchens, weddings and events.',
    weight: '5kg / 10kg',
  },
]

const steps = [
  {
    n: '01',
    title: 'Grass-fed mornings',
    text: 'Our herds graze free on open pasture, the way milk was always meant to start.',
  },
  {
    n: '02',
    title: 'Milked before sunrise',
    text: 'Collected fresh at dawn and chilled within the hour to lock in richness.',
  },
  {
    n: '03',
    title: 'Set slow, the old way',
    text: 'Cultured and set in small batches, patient enough to build real texture.',
  },
  {
    n: '04',
    title: 'On shelves by morning',
    text: 'Cold-chain delivery gets it to your table before the day even starts.',
  },
]

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-grass-fade">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-10 md:pt-24 md:pb-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-block bg-milk-100/80 text-pasture-800 text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full">
              From pasture to pot
            </p>
            <h1 className="font-display text-5xl md:text-6xl leading-[1.05] font-semibold text-pasture-900 mt-5 text-balance">
              Curd that still tastes like the field it came from.
            </h1>
            <p className="mt-5 text-lg text-pasture-800/90 max-w-md leading-relaxed">
              Hatsun Curd is set the slow way, from milk of grass-fed herds, so every
              spoon carries a little bit of green pasture with it.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-full bg-clay-600 text-milk-100 px-7 py-3.5 font-semibold hover:bg-clay-700 transition-colors"
              >
                See Our Curd
              </a>
              <Link
                href="/leads"
                className="rounded-full border-2 border-pasture-800 text-pasture-800 px-7 py-3.5 font-semibold hover:bg-pasture-800 hover:text-milk-100 transition-colors"
              >
                Partner With Us
              </Link>
            </div>
          </div>

          <div className="relative aspect-[6/4] rounded-3xl overflow-hidden shadow-xl ring-1 ring-pasture-300/40">
            <PastureScene />
          </div>
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-5 gap-10">
        <div className="md:col-span-2">
          <p className="text-sm font-semibold text-clay-600 uppercase tracking-wide">Our Story</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-pasture-900 mt-3 text-balance">
            Started in a village dairy, still run the same way.
          </h2>
        </div>
        <div className="md:col-span-3 text-pasture-800/90 leading-relaxed space-y-4 text-lg">
          <p>
            Hatsun Curd began with a simple idea: milk that comes from a cow standing
            in an open field, not a feedlot, tastes different. Richer, sweeter, more alive.
          </p>
          <p>
            Decades later, our herds still graze on real grass, our curd is still set
            in small batches, and our promise hasn't moved an inch — freshness, every
            single morning, without shortcuts.
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="bg-pasture-100">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p className="text-sm font-semibold text-clay-600 uppercase tracking-wide">How It's Set</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-pasture-900 mt-3 max-w-xl text-balance">
            Four honest steps between the field and your fridge.
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div key={s.n} className="bg-milk-100 rounded-2xl p-6 border border-pasture-200">
                <span className="font-display text-3xl text-pasture-400">{s.n}</span>
                <h3 className="font-display text-xl font-semibold text-pasture-900 mt-3">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-pasture-800/80 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-sm font-semibold text-clay-600 uppercase tracking-wide">Products</p>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-pasture-900 mt-3 max-w-xl text-balance">
          A curd for every table.
        </h2>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl border border-pasture-200 p-6 hover:shadow-lg hover:-translate-y-1 transition-all bg-milk-50"
            >
              <div className="h-28 rounded-xl bg-grass-fade mb-5 flex items-end justify-center">
                <div className="w-14 h-16 bg-milk-100 rounded-t-full border-2 border-pasture-700 mb-0" />
              </div>
              <h3 className="font-display text-lg font-semibold text-pasture-900">{p.name}</h3>
              <p className="mt-1 text-sm text-pasture-800/80 leading-relaxed">{p.desc}</p>
              <p className="mt-3 text-xs font-semibold text-clay-600 uppercase tracking-wide">
                {p.weight}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="bg-pasture-800">
        <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-display text-2xl md:text-3xl text-milk-100 font-semibold text-balance">
            Want Hatsun Curd on your shelves?
          </p>
          <Link
            href="/leads"
            className="rounded-full bg-sun-400 text-pasture-900 px-7 py-3.5 font-semibold hover:bg-sun-500 transition-colors whitespace-nowrap"
          >
            Get In Touch →
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
