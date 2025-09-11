import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const TitleWithIcon = () => {
  return (
    <View style={styles.container}>
      {/* Icon Image */}
      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/833/833314.png' }}
        style={styles.icon}
      />

      {/* Title Text */}
      <Text style={styles.title}>My Product</Text>
    </View>
  );
};

export default TitleWithIcon;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', // horizontal layout
    alignItems: 'center', // vertically center
    padding: 10,
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 8, // space between icon and text
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
