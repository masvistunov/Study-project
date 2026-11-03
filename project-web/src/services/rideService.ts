import { mockRides } from "../components/data/mocks/mocksRide";
import type { Ride } from "../types/rideType";

export const rideService = {
  async getFeaturedRides(): Promise<Ride[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockRides);
      }, 1000);
    });
  },
};