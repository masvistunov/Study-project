import { useState } from 'react';
import type { FormEvent } from 'react';

import {
  CheckCircle2,
  Loader2,
  Mail,
  User,
  Hash,
} from 'lucide-react';
import type { CreateJoinSignupInput } from '../../../../types/joinTypes';
import { joinService } from '../../../../services/joinService';


export default function JoinCTA() {
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [email, setEmail] = useState('');

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const signupData: CreateJoinSignupInput = {
        rider_name: name.trim(),
        rider_handle: handle.trim().replace(/^@/, '') || null,
        email: email.trim(),
      };

      const createdSignup = await joinService.createSignup(signupData);

      console.log('Signup created:', createdSignup);

      setSubmitted(true);
    } catch (error) {
      console.error('Signup error:', error);
      setError('Unable to complete your registration. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="join" className="relative overflow-hidden py-24">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/31439833/pexels-photo-31439833.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080"
          alt="Riders at sunset"
          className="h-full w-full object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-asphalt-950 via-asphalt-950/90 to-asphalt-950" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
        <div className="mb-4 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-ember-500" />

          <span className="section-label">Join the Collective</span>

          <div className="h-px w-12 bg-ember-500" />
        </div>

        <h2 className="font-display text-5xl tracking-wide text-asphalt-50 sm:text-6xl md:text-7xl">
          YOUR NEXT RIDE
          <br />
          <span className="text-ember-500">STARTS HERE</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-asphalt-300">
          Sign up to join group rides, post in the community feed, and connect with
          riders near you. No membership fee. Just two wheels and a full tank.
        </p>

        {submitted ? (
          <div className="mx-auto mt-10 flex max-w-md items-center justify-center gap-3 rounded-2xl border border-green-500/30 bg-green-500/10 px-6 py-5">
            <CheckCircle2 className="text-green-400" size={28} />

            <div className="text-left">
              <p className="font-bold text-green-400">You're in!</p>

              <p className="text-sm text-asphalt-300">
                Welcome to the collective, {name.split(' ')[0]}. Check the rides
                section above to sign up for your first group run.
              </p>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 max-w-md space-y-4 rounded-2xl border border-asphalt-800 bg-asphalt-900/80 p-6 backdrop-blur-sm"
          >
            <div className="relative">
              <User
                size={15}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-asphalt-500"
              />

              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name *"
                required
                className="w-full rounded-xl border border-asphalt-700 bg-asphalt-950 py-3.5 pl-11 pr-4 text-sm text-asphalt-100 placeholder-asphalt-500 transition-colors focus:border-ember-500 focus:outline-none"
              />
            </div>

            <div className="relative">
              <Hash
                size={15}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-asphalt-500"
              />

              <input
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="Rider handle (@you)"
                className="w-full rounded-xl border border-asphalt-700 bg-asphalt-950 py-3.5 pl-11 pr-4 text-sm text-asphalt-100 placeholder-asphalt-500 transition-colors focus:border-ember-500 focus:outline-none"
              />
            </div>

            <div className="relative">
              <Mail
                size={15}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-asphalt-500"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email *"
                required
                className="w-full rounded-xl border border-asphalt-700 bg-asphalt-950 py-3.5 pl-11 pr-4 text-sm text-asphalt-100 placeholder-asphalt-500 transition-colors focus:border-ember-500 focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-left text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Joining…
                </>
              ) : (
                'Join the Collective'
              )}
            </button>

            <p className="text-xs text-asphalt-500">
              We'll never spam you. Just ride notifications and community updates.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}