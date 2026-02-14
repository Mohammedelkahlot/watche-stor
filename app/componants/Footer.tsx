export default function Footer() {
  return (
    <footer className="bg-gray-800 text-background">
      <div className="max-w-5xl mx-auto px-6 py-10 ">

        {/* Top */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-white ">
          {/* Logo */}
          <h2 className="font-luxury text-2xl tracking-widest text-secondary">
            CLASSIC
          </h2>

          {/* Links */}
          <nav className="flex gap-6 text-sm">
            <a href="#" className="hover:text-secondary transition">
              Home
            </a>
            <a href="#" className="hover:text-secondary transition">
              Shop
            </a>
            <a href="#" className="hover:text-secondary transition">
              About
            </a>
            <a href="#" className="hover:text-secondary transition">
              Contact
            </a>
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-borderSoft my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
          <p>
            © {new Date().getFullYear()} CLASSIC Watches. All rights reserved.
          </p>

          <p>
            Designed with <span className="text-secondary">Elegance</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
