import { mockPosts } from '../components/data/mocks/mocksPost';
import type { CreatePostInput, Post } from '../types/communityType';



// Copie locale des données fictives
let posts: Post[] = [...mockPosts];

// Simulation du délai réseau
const delay = (ms = 600) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const communityService = {

  // Récupérer les publications
  async getPosts(): Promise<Post[]> {
    await delay();

    return [...posts]
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime()
      )
      .slice(0, 20);
  },

  // Créer une publication
  async createPost(input: CreatePostInput): Promise<Post> {
    await delay();

    const newPost: Post = {
      ...input,
      id: `post-${Date.now()}`,
      likes: 0,
      created_at: new Date().toISOString(),
    };

    posts = [newPost, ...posts];

    return newPost;
  },

  // Aimer une publication
  async likePost(postId: string): Promise<Post> {
    await delay(300);

    const postIndex = posts.findIndex(
      (post) => post.id === postId
    );

    if (postIndex === -1) {
      throw new Error('Post not found');
    }

    const updatedPost = {
      ...posts[postIndex],
      likes: posts[postIndex].likes + 1,
    };

    posts = posts.map((post) =>
      post.id === postId ? updatedPost : post
    );

    return updatedPost;
  },
};