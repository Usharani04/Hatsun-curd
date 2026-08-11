import Link from 'next/link'

export default function Footer() {
  return (
    <footer id="find-us" className="bg-pasture-900 text-milk-200">
      <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold text-milk-100">Hatsun Curd</p>
          <p className="mt-3 text-sm text-pasture-200 leading-relaxed max-w-xs">
            Milked at dawn, set slow in clay pots the traditional way. From our pastures
            to your table, every single morning.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-sun-400 uppercase tracking-wide">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-pasture-200">
            <li><a href="/#story" className="hover:text-milk-100">Our Story</a></li>
            <li><a href="/#process" className="hover:text-milk-100">How It's Set</a></li>
            <li><a href="/#products" className="hover:text-milk-100">Products</a></li>
            <li><Link href="/leads" className="hover:text-milk-100">Partner With Us</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-sun-400 uppercase tracking-wide">Reach Us</p>
          <ul className="mt-3 space-y-2 text-sm text-pasture-200">
            <li>hello@hatsuncurd.example</li>
            <li>+91 98765 43210</li>
            <li>Erode, Tamil Nadu, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-pasture-800 py-5 text-center text-xs text-pasture-400">
        © {new Date().getFullYear()} Hatsun Curd. Set with care, every morning.
      </div>
    </footer>
  )
}
