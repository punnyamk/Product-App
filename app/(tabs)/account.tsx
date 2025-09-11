import React, { useState } from "react";
import { Button, Modal, StyleSheet, Text, View } from "react-native";

const account = () => {
    const [modalVisible, setModalVisible] = useState(false);

 return (
    <View style={styles.container}>
      {/* Button to open modal */}
      <Button title="Open Modal" onPress={() => setModalVisible(true)} />

      {/* Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={{ marginBottom: 20 }}>Hello! This is a modal 🎉</Text>
            <Button title="Close Modal" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default account

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "red", 
  },
  modalContent: {
    width: 300,
    padding: 20,
    borderRadius: 10,
    backgroundColor: "green",
    alignItems: "center",
  },
});