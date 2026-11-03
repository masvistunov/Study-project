import { useEffect, useState } from 'react';
import { Mountain, Users } from 'lucide-react';
import type { Ride } from '../../../../types/rideType';
import { rideService } from '../../../../services/rideService';
import RideCard from '../../../RideCard';



export default function FeaturedRides() {
  const [rides, setRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRides = async () => {
      try {
        setLoading(true);

        const data = await rideService.getFeaturedRides();

        setRides(data);
      } catch (error) {
        setError('Unable to load rides. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchRides();
  }, []);

  if (loading) {
    return (
      <section id="rides" className="bg-asphalt-950 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="animate-pulse text-asphalt-500">
            Loading rides...
          </p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="rides" className="bg-asphalt-950 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-red-400">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="rides" className="relative bg-asphalt-950 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-12 bg-ember-500" />
              <span className="section-label">
                Upcoming Group Rides
              </span>
            </div>

            <h2 className="font-display text-4xl tracking-wide text-asphalt-50 sm:text-5xl">
              FIND YOUR NEXT <span className="text-ember-500">RUN</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-asphalt-400">
            Curated group rides organized by community members.
            From easy coastal cruises to advanced mountain switchbacks.
          </p>
        </div>

        {/* Rides */}
        {rides.length === 0 ? (
          <p className="text-asphalt-400">No rides available.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rides.map((ride) => (
              <RideCard key={ride.id} ride={ride} />
            ))}
          </div>
        )}

        {/* Bottom stats */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-asphalt-400">

          <div className="flex items-center gap-2 text-sm">
            <Mountain size={16} className="text-ember-500" />
            <span>Difficulty levels from easy to advanced</span>
          </div>

          <span className="text-asphalt-700">·</span>

          <div className="flex items-center gap-2 text-sm">
            <Users size={16} className="text-ember-500" />
            <span>Max group sizes for safe riding</span>
          </div>

        </div>
      </div>
    </section>
  );
}