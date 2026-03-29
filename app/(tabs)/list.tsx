import React from "react";
import { FlatList, SafeAreaView, Text, View } from "react-native";
import { globalStyles } from "../../styles/global";

type DemoItem = {
  id: string;
  title: string;
};

const demoData: DemoItem[] = [
  { id: "1", title: "Завдання 1 — BOLOHAN" },
  { id: "2", title: "Завдання 2 — BOLOHAN" },
  { id: "3", title: "Завдання 3 — BOLOHAN" },
];

export default function ListScreen() {
  return (
    <SafeAreaView style={globalStyles.container}>
      <Text style={globalStyles.titleText}>Список — BOLOHAN</Text>

      <FlatList
        data={demoData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={globalStyles.card}>
            <Text style={globalStyles.text}>{item.title}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
