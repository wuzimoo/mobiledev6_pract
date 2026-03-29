import React from "react";
import { SafeAreaView, Text } from "react-native";
import { globalStyles } from "../../styles/global";

export default function HomeScreen() {
  return (
    <SafeAreaView style={globalStyles.container}>
      <Text style={globalStyles.titleText}>Головна — BOLOHAN</Text>
      <Text style={globalStyles.text}>BOLOHAN DANIIL</Text>
      <Text style={globalStyles.text}>Практична 6: Network Layer</Text>
    </SafeAreaView>
  );
}
