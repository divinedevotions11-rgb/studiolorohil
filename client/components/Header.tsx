import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const menuItems = [
    {
      label: "Architecture",
      href: "#",
      submenu: [
        { label: "Commercial", href: "#" },
        { label: "Hospitality", href: "#" },
        { label: "Residential", href: "#" },
      ],
    },
    {
      label: "Design",
      href: "#",
      submenu: [
        { label: "Furniture", href: "#" },
        { label: "Objects", href: "#" },
        { label: "Bespoke", href: "#" },
        { label: "Lighting", href: "#" },
      ],
    },
    {
      label: "Creative",
      href: "#",
      submenu: [
        { label: "Exhibitions", href: "#" },
        { label: "Publications", href: "#" },
        { label: "Photography", href: "#" },
      ],
    },
    { label: "Videos", href: "#" },
    {
      label: "Studio",
      href: "#",
      submenu: [
        { label: "About", href: "#" },
        { label: "Contact", href: "#" },
        { label: "Jobs", href: "#" },
        { label: "Newsletter", href: "#" },
        { label: "Norm APAC", href: "#" },
        { label: "People", href: "#" },
      ],
    },
    {
      label: "Press",
      href: "https://normcph.presscloud.com/digitalshowroom/#/",
      external: true,
    },
  ];

  return (
    <header className="fixed top-0 w-full z-50" style={{ backgroundColor: "transparent" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <span className="text-2xl font-bold tracking-tight text-white drop-shadow-lg">
              Norm
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => (
              <div key={item.label} className="relative group">
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="px-3 py-2 text-sm font-medium text-white hover:text-gray-200 transition-colors drop-shadow uppercase tracking-wide"
                >
                  {item.label}
                </a>
                {item.submenu && (
                  <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-100 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 rounded-md">
                    {item.submenu.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className="block px-4 py-2 text-sm text-gray-900 hover:bg-gray-50 first:rounded-t-md last:rounded-b-md uppercase tracking-wide"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right side - Search + Mobile menu toggle */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <Search size={20} className="text-white drop-shadow" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X size={24} className="text-white drop-shadow" />
              ) : (
                <Menu size={24} className="text-white drop-shadow" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-6 border-t border-white/20 bg-black/40 backdrop-blur-sm">
            {menuItems.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() =>
                    setActiveSubmenu(
                      activeSubmenu === item.label ? null : item.label
                    )
                  }
                  className="w-full text-left px-3 py-3 text-sm font-medium text-white hover:bg-white/10 flex justify-between items-center uppercase tracking-wide"
                >
                  {item.label}
                  {item.submenu && (
                    <span
                      className={`transform transition-transform ${
                        activeSubmenu === item.label ? "rotate-180" : ""
                      }`}
                    >
                      ▼
                    </span>
                  )}
                </button>
                {item.submenu && activeSubmenu === item.label && (
                  <div className="bg-white/5">
                    {item.submenu.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className="block px-6 py-2 text-sm text-white/80 hover:text-white uppercase tracking-wide"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
