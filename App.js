import React from "react";
import { View, Text, Image, ScrollView, StatusBar, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const NAME = "Lance Munar";
const COURSE = "BS Information Technology";
const HOBBIES = ["Reading", "Gaming", "Basketball", "Driving", "Listening to music"];

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#333333" />

      <View style={styles.container}>
        <View style={styles.header}>
          <Image source={require("./assets/profile.jpg")} style={styles.avatar} />
          <Text style={styles.name}>{NAME}</Text>
          <Text style={styles.course}>{COURSE}</Text>
        </View>

        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.paragraph}>
          Hi! My name is Lance Adrian E. Munar, I am a student of Cavite State University
          my Course is BS Information Technology. My hobbies are driving, basketball, watching movies, listening to music,
          gaming, and im obsess with looking cars
          </Text>
          <Text style={styles.paragraph}>
           My goal is to become successful using what course i am currently taking and bring back what my parents have taugh and give then to me.
           Also go to a lot of places and see the beauty of other countries
          </Text>

          <Text style={styles.sectionTitle}>Hobbies</Text>
          {HOBBIES.map((hobby) => (
            <Text key={hobby} style={styles.listItem}>
              {"\u2022"} {hobby}
            </Text>
          ))}

          <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
          <Image
            source={{ uri: "https://picsum.photos/300/200" }}
            style={styles.onlineImage}
          />
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 {NAME}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#333333",
  },
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  header: {
    backgroundColor: "#333333",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: "#ffffff",
    marginBottom: 12,
  },
  name: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
  },
  course: {
    color: "#cccccc",
    fontSize: 14,
    marginTop: 4,
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222222",
    marginTop: 12,
    marginBottom: 6,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 20,
    color: "#444444",
    marginBottom: 8,
  },
  listItem: {
    fontSize: 14,
    color: "#444444",
    marginVertical: 2,
  },
  onlineImage: {
    width: 300,
    height: 200,
    borderRadius: 10,
    marginTop: 4,
    marginBottom: 16,
  },
  footer: {
    backgroundColor: "#333333",
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  footerText: {
    color: "#ffffff",
    fontSize: 12,
  },
});