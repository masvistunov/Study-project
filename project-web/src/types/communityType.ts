export interface Post {
    id: string;
    author_name: string;
    author_handle: string | null;
    author_avatar: string | null;
    content: string;
    image_url: string | null;
    bike: string | null;
    location: string | null;
    likes: number;
    created_at: string;
  }
  
  export interface CreatePostInput {
    author_name: string;
    author_handle: string | null;
    author_avatar: string;
    content: string;
    image_url: string | null;
    bike: string | null;
    location: string | null;
  }