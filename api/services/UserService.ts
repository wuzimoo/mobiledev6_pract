import { getUserProfile, type ApiUser } from "../apiUsers";

export class UserService {
  static async getUser(userId: number): Promise<ApiUser | null> {
    try {
      const user = await getUserProfile(userId);
      return user;
    } catch (error) {
      console.error("UserService.getUser error:", error);
      return null;
    }
  }

  static async getFormattedUserName(userId: number): Promise<string> {
    const user = await this.getUser(userId);

    if (!user) {
      return "Невідомий користувач";
    }

    return `${user.name} (з міста ${user.address.city})`;
  }
}
