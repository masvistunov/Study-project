import { useEffect, useState } from 'react';
import {
    FaGithub,
    FaInstagram,
    FaTwitter,
  } from "react-icons/fa6";

  import {
    Menu,
    ClosedCaption,
  } from "lucide-react";


function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
  
    useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 40);
      window.addEventListener('scroll', onScroll);
      return () => window.removeEventListener('scroll', onScroll);
    }, []);
  
    const links = [
      { label: 'Rides', href: '#rides' },
      { label: 'Feed', href: '#feed' },
      { label: 'Members', href: '#members' },
      { label: 'About', href: '#about' },
    ];
  
    return (
<header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass border-b border-asphalt-700/50 py-3' : 'py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ember-500 transition-transform duration-300 group-hover:rotate-12">
            <span className="font-display text-xl text-asphalt-950">R</span>
          </div>
          <span className="font-display text-2xl tracking-wider text-asphalt-50">
            RIDERS<span className="text-ember-500">COLLECTIVE</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium uppercase tracking-wider text-asphalt-300 transition-colors hover:text-ember-400"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#join" className="btn-primary">
            Join Us
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center text-asphalt-200 md:hidden"
          aria-label="Menu"
        >
          {open ? <ClosedCaption size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="glass mx-4 mt-3 rounded-2xl border border-asphalt-700/50 p-5 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium uppercase tracking-wider text-asphalt-300 hover:bg-asphalt-800 hover:text-ember-400"
              >
                {l.label}
              </a>
            ))}
            <a href="#join" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">
              Join Us
            </a>
          </div>
          <div className="mt-4 flex gap-4 border-t border-asphalt-700/50 pt-4">
            <FaInstagram size={18} className="text-asphalt-400" />
            <FaGithub size={18} className="text-asphalt-400" />
            <FaTwitter size={18} className="text-asphalt-400" />
          </div>
        </div>
      )}
    </header>
    );
}

export default Header;