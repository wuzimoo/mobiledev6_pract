import React, { useState } from "react";
import { Alert, SafeAreaView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { globalStyles } from "../../styles/global";

export default function ProfileScreen() {
  const [name, setName] = useState("BOLOHAN DANIIL");
  const [group, setGroup] = useState("Мобільна розробка");

  const onSave = () => {
    Alert.alert("Збережено", `Ім'я: ${name}\nГрупа: ${group}`);
  };

  const onClear = () => {
    setName("");
    setGroup("");
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <Text style={globalStyles.titleText}>Профіль — BOLOHAN DANIIL</Text>

      <View style={globalStyles.avatar}>
        <Text style={{ fontSize: 44 }}>👨‍🎓</Text>
      </View>

      <TextInput
        style={globalStyles.input}
        placeholder="Введіть ім'я"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={globalStyles.input}
        placeholder="Введіть групу"
        value={group}
        onChangeText={setGroup}
      />

      <View style={globalStyles.rowContainer}>
        <TouchableOpacity style={[globalStyles.button, globalStyles.primaryButton]} onPress={onSave}>
          <Text style={globalStyles.buttonText}>Зберегти</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[globalStyles.button, globalStyles.redBtn]} onPress={onClear}>
          <Text style={globalStyles.buttonText}>Очистити</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
