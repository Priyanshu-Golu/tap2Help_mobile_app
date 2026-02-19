import { Button, Text, View, Image } from "react-native";
import { router } from "expo-router";
import logo from "../assets/images/logo.png";


export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center",
        backgroundColor: "blue",
        paddingTop: 150,
      }}
    >
      <Image source={logo} style={{ width: 200, height: 200 }} />
      <Text style={{ color: "white" , fontSize: 35, fontWeight: "bold" ,padding: 10}}>Tap2Help</Text>
      <Text style={{ color: "white" , fontSize: 16, fontWeight: "bold" ,padding: 10}}>Local Help in One Tap</Text>
      <Button
        title="Sign In"
        onPress={() => {
          console.log("Sign in with Email");
        }}
        style={{
          backgroundColor: "white",
          color: "blue",
          fontSize: 16,
          fontWeight: "bold",
          textAlign: "center",
          textAlignVertical: "center",
          textAlignHorizontal: "center",
          borderRadius: 10,
          width: "100%",
          height: 50,
          justifyContent: "center",
          alignItems: "center",
          marginTop: 20,
          marginHorizontal: 20,
          marginBottom: 20,
          padding: 10
        }}
      />
      <Button
        title="Log In"
        onPress={() => {
          console.log("Sign in with Phone Number");
        }}
      />
    </View>
  );
}
