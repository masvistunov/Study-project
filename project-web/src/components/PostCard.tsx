import type { Post } from '../types/communityType';
import { Bike, Heart, MapPin } from 'lucide-react';
import { timeAgo } from '../utils/dateUtils';

interface PostCardProps {
    post: Post;
    onLike: (postId: string) => void;
    liking?: boolean;
  }

function PostCard({
    post,
    onLike,
    liking = false,
  }: PostCardProps) {
    return (
<article className="overflow-hidden rounded-2xl border border-asphalt-800 bg-asphalt-800/50 transition-all duration-300 hover:border-asphalt-700">

{/* Author */}
<div className="flex gap-4 p-5">

  <img
    src={
      post.author_avatar ||
      `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(post.author_name)}`
    }
    alt={post.author_name}
    className="h-12 w-12 flex-shrink-0 rounded-full object-cover ring-2 ring-asphalt-700"
  />

  <div className="min-w-0 flex-1">

    {/* Author information */}
    <div className="flex flex-wrap items-center gap-2">

      <span className="font-bold text-asphalt-50">
        {post.author_name}
      </span>

      {post.author_handle && (
        <span className="text-sm text-asphalt-500">
          @{post.author_handle.replace(/^@/, '')}
        </span>
      )}

      <span className="text-asphalt-600">·</span>

      <span className="text-xs text-asphalt-500">
        {timeAgo(post.created_at)}
      </span>

    </div>

    {/* Bike and location */}
    {(post.bike || post.location) && (
      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-ember-400">

        {post.bike && (
          <>
            <Bike size={12} />
            <span>{post.bike}</span>
          </>
        )}

        {post.bike && post.location && (
          <span className="text-asphalt-600">·</span>
        )}

        {post.location && (
          <>
            <MapPin size={12} />
            <span>{post.location}</span>
          </>
        )}

      </div>
    )}

    {/* Content */}
    <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-asphalt-200">
      {post.content}
    </p>

  </div>
</div>

{/* Post image */}
{post.image_url && (
  <div className="border-t border-asphalt-800">
    <img
      src={post.image_url}
      alt="Post attachment"
      className="max-h-96 w-full object-cover"
    />
  </div>
)}

{/* Actions */}
<div className="flex items-center gap-4 border-t border-asphalt-800 px-5 py-3">

  <button
    type="button"
    disabled={liking}
    onClick={() => onLike(post.id)}
    className="flex items-center gap-2 text-sm text-asphalt-400 transition-colors hover:text-ember-400 disabled:opacity-50"
  >
    <Heart
      size={16}
      className="transition-transform hover:scale-110"
    />

    <span className="font-mono text-xs">
      {post.likes}
    </span>
  </button>

</div>
</article>
    );
}

export default PostCard;