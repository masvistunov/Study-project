import { ChevronDown, MapPin, Users, Route } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      {/* bg */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2177200/pexels-photo-2177200.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280"
          alt="Lone rider on a foggy highway"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-asphalt-950/70 via-asphalt-950/60 to-asphalt-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-asphalt-950/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pt-20 sm:px-8">
        <div className="max-w-2xl animate-fade-up">
          <div className="mb-5 flex items-center gap-3">
            <div className="h-px w-12 bg-ember-500" />
            <span className="section-label">Est. 2019 — The Open Road Awaits</span>
          </div>

          <h1 className="font-display text-6xl leading-[0.95] tracking-wide text-asphalt-50 sm:text-7xl md:text-8xl lg:text-9xl">
            RIDE TOGETHER.
            <br />
            <span className="text-ember-500">LIVE</span> FREE.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-asphalt-200">
            A community built for riders by riders. Find your next group ride, share your
            build, and connect with passionate motorcyclists who get it.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#rides" className="btn-primary">
              Explore Rides
            </a>
            <a href="#feed" className="btn-ghost">
              See the Feed
            </a>
          </div>
        </div>

        {/* Quick stats bar */}
        <div className="mt-16 flex flex-wrap items-center gap-8 animate-fade-in">
          <div className="flex items-center gap-3">
            <Users className="text-ember-500" size={22} />
            <div>
              <div className="font-display text-2xl tracking-wide text-asphalt-50">4,200+</div>
              <div className="text-xs uppercase tracking-wider text-asphalt-400">Members</div>
            </div>
          </div>
          <div className="h-10 w-px bg-asphalt-700" />
          <div className="flex items-center gap-3">
            <Route className="text-ember-500" size={22} />
            <div>
              <div className="font-display text-2xl tracking-wide text-asphalt-50">120+</div>
              <div className="text-xs uppercase tracking-wider text-asphalt-400">Group Rides</div>
            </div>
          </div>
          <div className="h-10 w-px bg-asphalt-700" />
          <div className="flex items-center gap-3">
            <MapPin className="text-ember-500" size={22} />
            <div>
              <div className="font-display text-2xl tracking-wide text-asphalt-50">38</div>
              <div className="text-xs uppercase tracking-wider text-asphalt-400">Cities</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#rides"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-asphalt-300"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
