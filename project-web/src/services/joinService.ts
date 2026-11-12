
import { mockJoinSignups } from '../components/data/mocks/mocksJoin';
import type { CreateJoinSignupInput, JoinSignup } from '../types/joinTypes';


let signups: JoinSignup[] = [...mockJoinSignups];

const delay = (ms = 600) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const joinService = {
  async createSignup(
    input: CreateJoinSignupInput
  ): Promise<JoinSignup> {
    await delay();

    const newSignup: JoinSignup = {
      ...input,
      id: `signup-${Date.now()}`,
      created_at: new Date().toISOString(),
    };

    signups = [newSignup, ...signups];

    return newSignup;
  },
};