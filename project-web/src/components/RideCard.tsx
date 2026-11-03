
import {
    Calendar,
    MapPin,
    Route,
    Users,
    Clock,
    ChevronRight,
  } from 'lucide-react';
import type { Ride } from '../types/rideType';
  
  
  interface RideCardProps {
    ride: Ride;
  }
  
  const difficultyStyles = {
    easy: 'bg-green-500/15 text-green-400 border-green-500/30',
    intermediate: 'bg-ember-500/15 text-ember-400 border-ember-500/30',
    advanced: 'bg-red-500/15 text-red-400 border-red-500/30',
  };
  

function RideCard({ ride }: RideCardProps) {
    const signupPercentage = ride.max_riders > 0
    ? Math.min((ride.signup_count / ride.max_riders) * 100, 100)
    : 0;

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

  const formatTime = (date: string) =>
    new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
    return (
<article className="group relative overflow-hidden rounded-2xl border border-asphalt-800 bg-asphalt-900 transition-all duration-500 hover:border-ember-500/40">

{/* Image */}
<div className="relative h-52 overflow-hidden">
  <img
    src={ride.image_url}
    alt={ride.title}
    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-asphalt-900 via-transparent to-transparent" />

  <div
    className={`absolute right-3 top-3 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider ${difficultyStyles[ride.difficulty]}`}
  >
    {ride.difficulty}
  </div>

  <div className="absolute bottom-3 left-4 right-4">
    <h3 className="font-display text-2xl tracking-wide text-asphalt-50">
      {ride.title.toUpperCase()}
    </h3>
  </div>
</div>

{/* Body */}
<div className="p-5">
  <p className="mb-4 text-sm leading-relaxed text-asphalt-300 line-clamp-2">
    {ride.description}
  </p>

  <div className="space-y-2.5 border-t border-asphalt-800 pt-4">

    <div className="flex items-center gap-2.5 text-sm text-asphalt-300">
      <Calendar size={15} className="text-ember-500" />
      <span>{formatDate(ride.date)}</span>

      <Clock size={15} className="text-ember-500" />
      <span>{formatTime(ride.date)}</span>
    </div>

    <div className="flex items-center gap-2.5 text-sm text-asphalt-300">
      <MapPin size={15} className="text-ember-500" />
      <span>{ride.location}</span>
    </div>

    <div className="flex items-center gap-2.5 text-sm text-asphalt-300">
      <Route size={15} className="text-ember-500" />
      <span>{ride.distance_km} km</span>

      <Users size={15} className="text-ember-500" />
      <span>
        {ride.signup_count}/{ride.max_riders}
      </span>
    </div>
  </div>

  {/* Signup progress */}
  <div className="mt-4">
    <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-asphalt-800">
      <div
        className="h-full rounded-full bg-ember-500 transition-all duration-500"
        style={{ width: `${signupPercentage}%` }}
      />
    </div>

    <a
      href="#join"
      className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-ember-400"
    >
      <span>Sign up for this ride</span>
      <ChevronRight size={16} />
    </a>
  </div>
</div>
</article>
    );
}

export default RideCard;