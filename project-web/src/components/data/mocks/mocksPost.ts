import type { Post } from "../../../types/communityType";

export const sampleAvatars = [
  'https://images.pexels.com/photos/36123597/pexels-photo-36123597.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
  'https://images.pexels.com/photos/34969140/pexels-photo-34969140.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
  'https://images.pexels.com/photos/31833687/pexels-photo-31833687.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
  'https://images.pexels.com/photos/33323855/pexels-photo-33323855.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
];

export const mockPosts: Post[] = [
  {
    id: '1',
    author_name: 'Alex Morgan',
    author_handle: 'alexmoto',
    author_avatar: sampleAvatars[0],
    content: 'What an incredible ride this weekend! The mountain roads were absolutely amazing. Already looking forward to the next adventure!',
    image_url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39',
    bike: 'BMW GS 1250',
    location: 'Colorado, USA',
    likes: 24,
    created_at: '2026-11-03T09:30:00',
  },
  {
    id: '2',
    author_name: 'Sarah Williams',
    author_handle: 'sarah.rides',
    author_avatar: sampleAvatars[1],
    content: 'Finally finished upgrading my bike! New exhaust, improved suspension and a fresh paint job. What do you guys think?',
    image_url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc',
    bike: 'Yamaha MT-07',
    location: 'Los Angeles, USA',
    likes: 42,
    created_at: '2026-11-02T15:45:00',
  },
  {
    id: '3',
    author_name: 'James Carter',
    author_handle: 'jcarter',
    author_avatar: sampleAvatars[2],
    content: 'A beautiful morning ride with some great people. Nothing beats the feeling of being on the open road.',
    image_url: null,
    bike: 'Kawasaki Z900',
    location: 'San Francisco, USA',
    likes: 16,
    created_at: '2026-11-01T08:15:00',
  },
  {
    id: '4',
    author_name: 'Michael Brown',
    author_handle: 'mike.brown',
    author_avatar: sampleAvatars[3],
    content: 'Looking for riding buddies around town. Anyone planning a group ride this weekend?',
    image_url: null,
    bike: 'Honda Africa Twin',
    location: 'Denver, USA',
    likes: 8,
    created_at: '2026-10-30T18:20:00',
  },
];