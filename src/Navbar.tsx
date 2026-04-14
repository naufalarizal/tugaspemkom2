// ==========================================
// ORGANISM: Navbar = Logo + NavLinks (Molecules) + Button (Atom)
// ==========================================

import Button from "./button";
import NavLink from "./Navlink";

const NAV_ITEMS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Kompetisi", href: "#kompetisi" },
  { label: "Workshop", href: "#workshop" },
  { label: "Seminar", href: "#seminar" },
  { label: "Speakers", href: "#speakers" },
  { label: "Tableaux", href: "#tableaux" },
];

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="text-xl font-bold text-orange-600 tracking-tight">
          INV<span className="text-gray-800">O</span>FEST
        </a>

        {/* NavLinks (Molecules) */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.href} label={item.label} href={item.href} />
          ))}
        </div>

        {/* CTA Button (Atom) */}
        <Button title="Daftar Sekarang" variant="primary" />
      </div>
    </nav>
  );
};

export default Navbar;