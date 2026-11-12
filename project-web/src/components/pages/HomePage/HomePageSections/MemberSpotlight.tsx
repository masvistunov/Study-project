import { Wrench, Trophy, MapPinned, Users } from 'lucide-react';

const members = [
  {
    name: 'Marcus Reid',
    handle: 'twoStrokeTerror',
    avatar: 'https://images.pexels.com/photos/36123597/pexels-photo-36123597.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    bike: 'Yamaha RD350',
    location: 'Portland, OR',
    stat: '182 rides',
    statLabel: 'rides logged',
    tag: 'Legend',
    tagColor: 'text-ember-400 bg-ember-500/10 border-ember-500/20',
  },
  {
    name: 'Lena Vasquez',
    handle: 'lenarides',
    avatar: 'https://images.pexels.com/photos/34969140/pexels-photo-34969140.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    bike: 'BMW F800GS',
    location: 'Denver, CO',
    stat: '24k miles',
    statLabel: 'this year',
    tag: 'Explorer',
    tagColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    name: 'Danny Cho',
    handle: 'desmoDan',
    avatar: 'https://images.pexels.com/photos/31833687/pexels-photo-31833687.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    bike: 'Ducati Panigale V2',
    location: 'Monterey, CA',
    stat: '1:32.8',
    statLabel: 'best lap',
    tag: 'Racer',
    tagColor: 'text-red-400 bg-red-500/10 border-red-500/20',
  },
  {
    name: 'Sofia Bauer',
    handle: 'sofiaR6',
    avatar: 'https://images.pexels.com/photos/33323855/pexels-photo-33323855.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    bike: 'Yamaha SR400 build',
    location: 'Brooklyn, NY',
    stat: '7 builds',
    statLabel: 'completed',
    tag: 'Builder',
    tagColor: 'text-green-400 bg-green-500/10 border-green-500/20',
  },
];

const features = [
  {
    icon: MapPinned,
    title: 'Group Rides',
    desc: 'Join organized rides with verified route maps, meetup points, and safety briefings.',
  },
  {
    icon: Wrench,
    title: 'Build Gallery',
    desc: 'Document your custom builds and get feedback from veteran mechanics and fabricators.',
  },
  {
    icon: Trophy,
    title: 'Track Days',
    desc: 'Reserve track sessions with the community. Split costs, share lap data, get faster.',
  },
  {
    icon: Users,
    title: 'Local Chapters',
    desc: '38 city-based chapters with monthly meetups, BBQs, and overnight adventure rides.',
  },
];

export default function MemberSpotlight() {
  return (
    <section id="members" className="relative bg-asphalt-950 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-12 bg-ember-500" />
              <span className="section-label">Member Spotlight</span>
            </div>
            <h2 className="font-display text-4xl tracking-wide text-asphalt-50 sm:text-5xl">
              THE PEOPLE BEHIND <span className="text-ember-500">THE HELMETS</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-asphalt-400">
            Riders from every discipline — ADV, sport, cruiser, custom. Real people,
            real stories, real miles.
          </p>
        </div>

        {/* Members grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((m) => (
            <div
              key={m.handle}
              className="group relative overflow-hidden rounded-2xl border border-asphalt-800 bg-asphalt-900 p-6 text-center transition-all duration-500 hover:border-ember-500/30 hover:shadow-[0_8px_40px_-12px_rgba(249,115,22,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-ember-500/0 to-ember-500/0 opacity-0 transition-opacity duration-500 group-hover:from-ember-500/5 group-hover:to-transparent group-hover:opacity-100" />
              <div className="relative">
                <div className="mx-auto mb-4 h-24 w-24 overflow-hidden rounded-full ring-2 ring-asphalt-700 transition-all duration-500 group-hover:ring-ember-500">
                  <img
                    src={m.avatar}
                    alt={m.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <span
                  className={`mb-2 inline-block rounded-full border px-3 py-0.5 text-xs font-bold uppercase tracking-wider ${m.tagColor}`}
                >
                  {m.tag}
                </span>
                <h3 className="font-bold text-asphalt-50">{m.name}</h3>
                <p className="text-xs text-asphalt-500">@{m.handle}</p>

                <div className="mt-3 space-y-1 border-t border-asphalt-800 pt-3">
                  <div className="font-display text-xl tracking-wide text-ember-400">{m.stat}</div>
                  <div className="text-xs uppercase tracking-wider text-asphalt-500">{m.statLabel}</div>
                </div>
                <div className="mt-3 text-xs text-asphalt-400">
                  <span className="font-semibold text-asphalt-300">{m.bike}</span>
                  <br />
                  {m.location}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div id="about" className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-asphalt-800 bg-asphalt-800 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="bg-asphalt-900 p-7 transition-colors hover:bg-asphalt-800/70">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-ember-500/10">
                <f.icon size={24} className="text-ember-500" />
              </div>
              <h3 className="mb-2 font-display text-lg tracking-wide text-asphalt-50">{f.title.toUpperCase()}</h3>
              <p className="text-sm leading-relaxed text-asphalt-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
