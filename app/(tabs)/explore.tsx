import { StyleSheet, Text, View } from "react-native";

const explore = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>explore</Text>
    </View>
  );
};

export default explore;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor:"lightyellow",
  },
  text: {
    color: "red",
    fontSize: 20,
  },
});
