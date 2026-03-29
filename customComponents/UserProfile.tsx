import React, { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { UserService } from "../api/services/UserService";
import { globalStyles } from "../styles/global";

type UserProfileProps = {
  userId: number;
};

export function UserProfile({ userId }: UserProfileProps) {
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);

      try {
        const formattedName = await UserService.getFormattedUserName(userId);
        setUserName(formattedName);
      } catch (error) {
        console.error("Помилка при завантаженні користувача:", error);
        setUserName("Помилка завантаження");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userId]);

  if (loading) {
    return <ActivityIndicator size="small" color="#0000ff" style={{ margin: 20 }} />;
  }

  return (
    <View style={globalStyles.card}>
      <Text style={globalStyles.text}>Привіт, {userName}!</Text>
      <Text style={globalStyles.text}>Ваш ID: {userId}</Text>
    </View>
  );
}
