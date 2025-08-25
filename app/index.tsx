import coffeeShopImage from "@/assets/images/coffee-shop.jpg";
import { Link } from "expo-router";
import React from "react";
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={coffeeShopImage}
        resizeMode="cover"
        style={styles.imageBackground}
      >
        <Text style={styles.text}>Coffee Shop</Text>
        <Link href="/contact" style={styles.link}>
          Explore
        </Link>
        <Pressable
          style={styles.button}
          onPress={() => alert("Explore BTN Pressed")}
        >
          <Text style={styles.buttonText}>Explore BTN</Text>
        </Pressable>
      </ImageBackground>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    alignContent: "center",
    justifyContent: "center",
    backgroundColor: "#c9c9c9ff",
  },

  imageBackground: {
    width: "100%",
    height: "100%",
    flex: 1,
    resizeMode: "center",
    justifyContent: "center",
    gap: 12,
  },

  text: {
    color: "#FFF",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "Arial",
    backgroundColor: "rgba(0,0,0,0.5)",
    opacity: 0.99,
  },

  button: {
    height: 50,
    width: 150,
    backgroundColor: "#6200ee",
    borderRadius: 8,
    marginHorizontal: "auto",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "bold",
    fontSize: 20,
    textTransform: "uppercase",
    color: "#FFF",
  },

  buttonText: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  link: {
    color: "#FFF",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "Arial",
    textDecorationLine: "underline",
    backgroundColor: "rgba(0,0,0,0.5)",
    opacity: 0.99,
  },
});
