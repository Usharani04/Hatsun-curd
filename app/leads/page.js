import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LeadForm from '@/components/LeadForm'
import ScrollProgress from '@/components/ScrollProgress'

export const metadata = {
  title: 'Partner With Hatsun Curd — Get In Touch',
}

export default function LeadsPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <section className="bg-grass-fade">
        <div className="max-w-4xl mx-auto px-6 py-16 md:py-20 text-center">
          <p className="inline-block bg-milk-100/80 text-pasture-800 text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full">
            Let's talk
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-pasture-900 mt-5 text-balance">
            Bring Hatsun Curd to your store, kitchen, or event.
          </h1>
          <p className="mt-4 text-lg text-pasture-800/90 max-w-xl mx-auto leading-relaxed">
            Leave your details and our team will call you back within one business
            day to talk stock, pricing, and delivery.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 -mt-10 md:-mt-14 pb-20 relative">
        <LeadForm />
      </section>

      <Footer />
    </>
  )
}
