import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-milk-100/90 backdrop-blur border-b border-pasture-200">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-2xl font-semibold text-pasture-800">
          Hatsun <span className="text-clay-600">Curd</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 font-body text-sm font-medium text-pasture-800">
          <a href="/#story" className="hover:text-clay-600 transition-colors">Our Story</a>
          <a href="/#process" className="hover:text-clay-600 transition-colors">How It's Set</a>
          <a href="/#products" className="hover:text-clay-600 transition-colors">Products</a>
          <a href="/#find-us" className="hover:text-clay-600 transition-colors">Find Us</a>
        </div>
        <Link
          href="/leads"
          className="rounded-full bg-pasture-800 text-milk-100 px-5 py-2.5 text-sm font-semibold hover:bg-pasture-700 hover:animate-jump active:scale-95 transition-colors"
        >
          Become a Stockist
        </Link>
      </nav>
    </header>
  )
}
