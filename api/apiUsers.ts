import { apiUsers } from "./init";

export interface ApiUser {
  id: number;
  name: string;
  address: {
    city: string;
  };
}

export async function getUserProfile(userId: number): Promise<ApiUser> {
  const response = await apiUsers.get<ApiUser>(`/users/${userId}`);
  return response.data;
}
