import { NavLink, Link } from "react-router-dom";

const links = [
  { to: "/", label: "خانه", end: true },
  { to: "/products", label: "محصولات" },
  { to: "/orders", label: "سفارش‌ها" },
  { to: "/support", label: "پشتیبانی" },
  { to: "/about", label: "درباره ما" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          کالابازار<span className="navbar__logo-dot">.</span>
        </Link>

        <nav className="navbar__links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                "navbar__link" + (isActive ? " navbar__link--active" : "")
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
