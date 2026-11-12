export interface JoinSignup {
    id: string;
    rider_name: string;
    rider_handle: string | null;
    email: string;
    created_at: string;
  }
  
  export interface CreateJoinSignupInput {
    rider_name: string;
    rider_handle: string | null;
    email: string;
  }