import { useEffect, useState, type FormEvent } from 'react';

import {
  MapPin,
  Bike,
  Send,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import type { Post } from '../../../../types/communityType';
import { communityService } from '../../../../services/communityServices';
import { sampleAvatars } from '../../../data/mocks/mocksPost';
import PostCard from '../../../PostCard';


export default function CommunityFeed() {

  // Posts
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedError, setFeedError] = useState<string | null>(null);

  // Form fields
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [content, setContent] = useState('');
  const [bike, setBike] = useState('');
  const [location, setLocation] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  // Form states
  const [showImageInput, setShowImageInput] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Like states
  const [likingPostIds, setLikingPostIds] = useState<string[]>([]);


  // Fetch posts
  useEffect(() => {

    const fetchPosts = async () => {
      try {
        setLoading(true);
        setFeedError(null);

        const data = await communityService.getPosts();

        setPosts(data);

      } catch (error) {
        setFeedError('Unable to load community posts.');

      } finally {
        setLoading(false);
      }
    };

    fetchPosts();

  }, []);


  // Create post
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {

    e.preventDefault();

    if (!name.trim() || !content.trim()) return;

    try {
      setSubmitting(true);
      setFormError(null);

      const avatar =
        sampleAvatars[Math.floor(Math.random() * sampleAvatars.length)];

      const newPost = await communityService.createPost({

        author_name: name.trim(),

        author_handle: handle.trim().replace(/^@/, '') || null,

        author_avatar: avatar,

        content: content.trim(),

        image_url: imageUrl.trim() || null,

        bike: bike.trim() || null,

        location: location.trim() || null,

      });

      // Add new post to the beginning of the feed
      setPosts((prev) => [newPost, ...prev]);

      // Reset form
      setContent('');
      setBike('');
      setLocation('');
      setImageUrl('');
      setShowImageInput(false);

    } catch (error) {
      setFormError('Unable to publish your post. Please try again.');

    } finally {
      setSubmitting(false);
    }
  };


  // Like post
  const handleLike = async (postId: string) => {

    if (likingPostIds.includes(postId)) return;

    try {

      setLikingPostIds((prev) => [...prev, postId]);

      const updatedPost = await communityService.likePost(postId);

      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId ? updatedPost : post
        )
      );

    } catch (error) {
      setFeedError('Unable to like this post.');

    } finally {

      setLikingPostIds((prev) =>
        prev.filter((id) => id !== postId)
      );

    }
  };


  return (
    <section id="feed" className="relative bg-asphalt-900 py-24">

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">

          <div>

            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-12 bg-ember-500" />
              <span className="section-label">
                My Community Feed
              </span>
            </div>

            <h2 className="font-display text-4xl tracking-wide text-asphalt-50 sm:text-5xl">
              LATEST FROM <span className="text-ember-500">THE ROAD</span>
            </h2>

          </div>

          <p className="max-w-md text-sm leading-relaxed text-asphalt-400">
            Share your ride reports, build progress, and road stories.
            The community is always listening.
          </p>

        </div>


        <div className="grid gap-8 lg:grid-cols-[400px_1fr]">

          {/* Post form */}
          <div className="lg:sticky lg:top-28 lg:self-start">

            <div className="rounded-2xl border border-asphalt-800 bg-asphalt-800/50 p-6 sm:p-8">

              <h3 className="mb-4 font-display text-xl tracking-wide text-asphalt-50">
                POST TO THE FEED
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Name and handle */}
                <div className="grid grid-cols-2 gap-3">

                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name *"
                    required
                    className="min-w-0 rounded-xl border border-asphalt-700 bg-asphalt-900 px-4 py-3 text-sm text-asphalt-100 placeholder-asphalt-500 transition-colors focus:border-ember-500 focus:outline-none"
                  />

                  <input
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@handle"
                    className="min-w-0 rounded-xl border border-asphalt-700 bg-asphalt-900 px-4 py-3 text-sm text-asphalt-100 placeholder-asphalt-500 transition-colors focus:border-ember-500 focus:outline-none"
                  />

                </div>


                {/* Content */}
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="What's on your mind, rider?"
                  required
                  rows={4}
                  className="w-full resize-none rounded-xl border border-asphalt-700 bg-asphalt-900 px-4 py-3 text-sm text-asphalt-100 placeholder-asphalt-500 transition-colors focus:border-ember-500 focus:outline-none"
                />


                {/* Bike and location */}
                <div className="grid grid-cols-2 gap-3">

                  <div className="relative">

                    <Bike
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-asphalt-500"
                    />

                    <input
                      value={bike}
                      onChange={(e) => setBike(e.target.value)}
                      placeholder="Bike"
                      className="w-full rounded-xl border border-asphalt-700 bg-asphalt-900 py-3 pl-9 pr-3 text-sm text-asphalt-100 placeholder-asphalt-500 transition-colors focus:border-ember-500 focus:outline-none"
                    />

                  </div>

                  <div className="relative">

                    <MapPin
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-asphalt-500"
                    />

                    <input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Location"
                      className="w-full rounded-xl border border-asphalt-700 bg-asphalt-900 py-3 pl-9 pr-3 text-sm text-asphalt-100 placeholder-asphalt-500 transition-colors focus:border-ember-500 focus:outline-none"
                    />

                  </div>

                </div>


                {/* Image URL */}
                {showImageInput && (

                  <div className="relative animate-fade-in">

                    <ImageIcon
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-asphalt-500"
                    />

                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="Image URL (https://…)"
                      className="w-full rounded-xl border border-asphalt-700 bg-asphalt-900 py-3 pl-9 pr-10 text-sm text-asphalt-100 placeholder-asphalt-500 transition-colors focus:border-ember-500 focus:outline-none"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        setShowImageInput(false);
                        setImageUrl('');
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-asphalt-500 hover:text-asphalt-300"
                    >
                      <X size={14} />
                    </button>

                  </div>

                )}


                {/* Form error */}
                {formError && (
                  <p className="text-xs text-red-400">
                    {formError}
                  </p>
                )}


                {/* Submit actions */}
                <div className="flex items-center gap-3">

                  <button
                    type="submit"
                    disabled={submitting || !name.trim() || !content.trim()}
                    className="btn-primary flex-1 disabled:opacity-50"
                  >
                    <Send size={16} />

                    {submitting ? 'Posting…' : 'Post'}
                  </button>

                  {!showImageInput && (

                    <button
                      type="button"
                      onClick={() => setShowImageInput(true)}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-asphalt-700 text-asphalt-300 transition-colors hover:border-ember-500 hover:text-ember-400"
                    >
                      <ImageIcon size={18} />
                    </button>

                  )}

                </div>

              </form>

            </div>

          </div>


          {/* Feed */}
          <div className="space-y-5">

            {/* Loading */}
            {loading && (
              <div className="py-20 text-center text-asphalt-500">
                Loading feed…
              </div>
            )}


            {/* Error */}
            {!loading && feedError && (
              <div className="py-20 text-center text-red-400">
                {feedError}
              </div>
            )}


            {/* Empty state */}
            {!loading && !feedError && posts.length === 0 && (
              <div className="py-20 text-center text-asphalt-500">
                No posts yet. Be the first to share!
              </div>
            )}


            {/* Posts */}
            {!loading && !feedError && posts.map((post) => (

              <PostCard
                key={post.id}
                post={post}
                onLike={handleLike}
                liking={likingPostIds.includes(post.id)}
              />

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}