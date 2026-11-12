import { Mail } from 'lucide-react';

const linkGroups = [
  {
    title: 'Community',
    links: ['Group Rides', 'Local Chapters', 'Track Days', 'Build Gallery'],
  },
  {
    title: 'Resources',
    links: ['Ride Safety', 'Route Maps', 'Gear Reviews', 'Mechanic Network'],
  },
  {
    title: 'About',
    links: ['Our Story', 'Code of Conduct', 'Partners', 'Contact'],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-asphalt-800 bg-asphalt-950 py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ember-500">
                <span className="font-display text-xl text-asphalt-950">R</span>
              </div>
              <span className="font-display text-xl tracking-wider text-asphalt-50">
                RIDERS<span className="text-ember-500">COLLECTIVE</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-asphalt-400">
              A community built for riders by riders. Find your people, find your road.
            </p>
            <div className="mt-5 flex gap-3">
              {[ Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-asphalt-700 text-asphalt-400 transition-all hover:border-ember-500 hover:text-ember-400"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {linkGroups.map((g) => (
            <div key={g.title}>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-ember-500">
                {g.title}
              </h4>
              <ul className="space-y-2.5">
                {g.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-asphalt-400 transition-colors hover:text-asphalt-200"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-asphalt-800 pt-8 sm:flex-row">
          <p className="text-xs text-asphalt-500">
            © 2026 Riders Collective. All rights reserved. Ride safe.
          </p>
          <div className="flex items-center gap-2 text-xs text-asphalt-500">
            <span className="font-mono">RIDE</span>
            <span className="h-1 w-1 rounded-full bg-ember-500" />
            <span className="font-mono">FAST</span>
            <span className="h-1 w-1 rounded-full bg-ember-500" />
            <span className="font-mono">RIDE SAFE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
