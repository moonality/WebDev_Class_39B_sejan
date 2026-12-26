import { useState } from "react";
import Container from "./container";
import Button from "../ui/Button";
import { Link, useNavigate } from "react-router-dom";
import Avatar from "../ui/Avatar";
import { useAuth } from "../../context/AuthContext";

const links = [
  { label: "Features", href: "/#features" },
  { label: "How it works", to: "/how-it-works" },
  { label: "Contact", href: "/#contact" },
];
// Page links use the router, section links (with #) use a normal anchor.
function NavItem({ link, className, onClick }) {
  if (link.to) {
    return (
      <Link to={link.to} className={className} onClick={onClick}>
        {link.label}
      </Link>
    );
  }
  return (
    <a href={link.href} className={className} onClick={onClick}>
      {link.label}
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const visibleLinks = user ? links.filter((link) => link.to) : links;

  async function handleLogout() {
    setOpen(false);
    await logout();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-extrabold text-brand-900">
          <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="#2f8a3f" />
            <path d="M46 16C26 16 16 26 16 40c0 4 1 6 2 8 2-12 10-20 22-24-9 5-15 12-18 24 2 1 4 1 6 1 14 0 22-10 18-33z" fill="#fff" />
          </svg>
          SmartCal
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {visibleLinks.map((link) => (
            <NavItem
              key={link.label}
              link={link}
              className="text-slate-600 hover:text-brand-700"
            />
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              {user.role === "admin" && (
                <Button as={Link} to="/admin" variant="ghost">
                  Admin
                </Button>
              )}
              <Button as={Link} to="/dashboard" variant="ghost">
                My pantry
              </Button>
              <Link to="/profile" aria-label="Your profile"><Avatar user={user} className="h-10 w-10" /></Link>
              <Button variant="outline" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="ghost">
                Log in
              </Button>
              <Button as={Link} to="/register">
                Get started
              </Button>
            </>
          )}
        </div>
        <button
          type="button"
          className="min-h-11 rounded-lg px-4 font-semibold text-slate-700
hover:bg-slate-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>
      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {visibleLinks.map((link) => (
              <NavItem
                key={link.label}
                link={link}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base text-slate-700
hover:bg-slate-100"
              />
            ))}
            <div className="mt-2 flex flex-col gap-2">
              {user ? (
                <>
                  {user.role === "admin" && (
                    <Button
                      as={Link}
                      to="/admin"
                      variant="outline"
                      onClick={() => setOpen(false)}
                    >
                      Admin
                    </Button>
                  )}
                  <Button
                    as={Link}
                    to="/dashboard"
                    variant="outline"
                    onClick={() => setOpen(false)}
                  >
                    My pantry
                  </Button>
                  <Button onClick={handleLogout}>Log out</Button>
                </>
              ) : (
                <>
                  <Button as={Link} to="/login" variant="outline">
                    Log in
                  </Button>
                  <Button as={Link} to="/register">
                    Get started
                  </Button>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
