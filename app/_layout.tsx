import { Stack } from "expo-router";
import { SafeAreaView, StatusBar } from "react-native";

export default function RootLayout() {
  return( 
    <SafeAreaView style={{ flex: 1 , backgroundColor: "blue" }}>
      <StatusBar style="auto" />
      <Stack />
    </SafeAreaView>
  );
}
