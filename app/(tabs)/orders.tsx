import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { CollapsibleSection } from "../components/CollapsibleSection";

const relatedProductsDummy = [
  {
    id: "1",
    name: "Banana",
    price: "$35",
    image:
      "https://www.kindpng.com/picc/m/178-1782730_french-fries-png-free-download-french-fries-png.png",
  },
  {
    id: "2",
    name: "Apple",
    price: "$45",
    image: "https://cdn-icons-png.flaticon.com/512/415/415733.png",
  },
  {
    id: "3",
    name: "Orange",
    price: "$40",
    image: "https://cdn-icons-png.flaticon.com/512/415/415733.png",
  },
  {
    id: "4",
    name: "Strawberry",
    price: "$60",
    image: "https://cdn-icons-png.flaticon.com/512/135/135620.png",
  },
];

const dummyProduct = {
  id: "1",
  name: "Lays Chips",
  price: "20",
  image: require("../../assets/images/lays.jpg"),
  description: "Crispy and salty potato chips, perfect for snacking.",
};

const Orders = () => {
  const [qty, setQty] = useState(1);
  const [modalVisible, setModalVisible] = useState(false);
  const [wishlist, setWishlist] = useState(false);

  const router = useRouter();
  const product = dummyProduct;

  return (
    <ScrollView>
      <LinearGradient
        colors={["#d4ebf2", "#fff"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.container}
      >
        <View style={styles.imageWrapper}>
          <Image source={product.image} style={styles.image} />
          <View style={styles.offer}>
            <Text style={styles.offertext}>30%</Text>
            <Text style={styles.offertext}>OFF</Text>
          </View>

          <TouchableOpacity
            onPress={() => setWishlist(!wishlist)}
            style={styles.heartIconContainer}
          >
            <Ionicons
              name={wishlist ? "heart" : "heart-outline"}
              size={28}
              color={wishlist ? "red" : "grey"}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.meta}>{qty} pack</Text>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>AED {product.price}</Text>
          <View style={styles.qtyBox}>
            <TouchableOpacity
              onPress={() => setQty(Math.max(1, qty - 1))}
              style={styles.qtyBtn}
            >
              <Text style={styles.qtyText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.qtyValue}>{qty}</Text>
            <TouchableOpacity
              onPress={() => setQty(qty + 1)}
              style={styles.qtyBtn}
            >
              <Text style={styles.qtyText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View>
          <Text>per / carton </Text>
        </View>
        <TouchableOpacity style={styles.box}>
          <Text style={styles.label}>Per Carton</Text>
          <Ionicons name="chevron-down" size={18} color="#888" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.chatBtn}>
          <Text style={styles.chatText}>💬 Chat with us</Text>
          <Ionicons name="chevron-forward" size={16} color="black" />
        </TouchableOpacity>
        <CollapsibleSection
          title="Product Details"
          subtitle="Care Instructions, Pack Contains"
          content="Care Instructions: Wash before use, Keep away from direct sunlight, Store in a cool and dry place."
        />
        <CollapsibleSection
          title="Know your Product"
          subtitle="Description"
          content={product.description}
        />

        <View>
          <Text style={styles.relatedTitle}>Related Products</Text>
          <FlatList
            horizontal
            data={relatedProductsDummy}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.relatedCard}>
                <Image source={{ uri: item.image }} style={styles.relatedImg} />
                <Text>{item.name}</Text>
                <Text style={styles.relatedPrice}>{item.price}</Text>
                <TouchableOpacity
                  style={styles.addToCartBtn}
                  onPress={() => setModalVisible(true)}
                >
                  <Text style={styles.relatedAddToCartText}>Add to Cart</Text>
                </TouchableOpacity>
              </View>
            )}
            showsHorizontalScrollIndicator={false}
          />
        </View>

        <View style={styles.bottomBar}>
          <Text style={styles.bottomPrice}>AED {product.price}</Text>
          <TouchableOpacity
            style={styles.addToCartBtn}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>

        <Modal
          transparent
          animationType="fade"
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>Added to Cart</Text>
              <Text style={styles.modalMessage}>
                {product.name} has been added to your cart.
              </Text>

              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={[styles.modalBtn, { backgroundColor: "#ccc" }]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text>Close</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalBtn, { backgroundColor: "#1976d2" }]}
                  onPress={() => {
                    setModalVisible(false);
                    router.push("/cart");
                  }}
                >
                  <Text style={{ color: "#fff" }}>Go to Cart</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </LinearGradient>
    </ScrollView>
  );
};

export default Orders;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  imageWrapper: {
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
  },
  image: { width: 250, height: 350, resizeMode: "contain" },
  offer: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: "#86c5da",
    padding: 6,
    borderBottomLeftRadius: 8,
  },
  heartIconContainer: {
    position: "absolute",
    top: 52,
    right: 5,
    zIndex: 2,
    padding: 4,
  },

  title: { fontSize: 20, fontWeight: "bold", marginTop: 12 },
  meta: { fontSize: 12, color: "grey" },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  price: { fontSize: 18, fontWeight: "600" },
  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#3f91d0ff",
    borderRadius: 16,
    overflow: "hidden",
  },
  qtyBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#fff",
  },
  qtyText: { fontSize: 18, fontWeight: "bold", color: "lightblue" },
  qtyValue: {
    paddingHorizontal: 16,
    fontSize: 16,
    textAlign: "center",
    color: "lightblue",
  },
  chatBtn: {
    backgroundColor: "#e5fbe5",
    padding: 12,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 16,
  },
  chatText: { color: "#2e7d32", fontWeight: "500" },
  relatedTitle: { fontSize: 16, fontWeight: "bold", marginVertical: 12 },
  relatedCard: {
    width: 120,
    marginRight: 12,
    backgroundColor: "#fafafa",
    padding: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  relatedImg: { width: 80, height: 80, marginBottom: 8 },
  relatedPrice: { fontWeight: "600" },
  relatedAddToCartText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 11,
    width: 70,
    height: 20,
  },
  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderTopWidth: 1,
    borderColor: "#eee",
    marginTop: 16,
  },
  bottomPrice: { fontSize: 18, fontWeight: "bold" },
  addToCartBtn: {
    backgroundColor: "#1976d2",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  addToCartText: { color: "#fff", fontWeight: "600" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    width: "80%",
    alignItems: "center",
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  modalMessage: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  modalBtn: {
    flex: 1,
    marginHorizontal: 5,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  offertext: {
    color: "white",
  },
  box: {
    flexDirection: "row", // Arrange Text and Icon in a row
    alignItems: "center", // Center vertically
    justifyContent: "space-between", // Space between text and icon

    paddingVertical: 10,
    paddingHorizontal: 14,

    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
    width: 140,
    marginBottom: 10,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    marginTop: 10,
  },

  label: {
    fontSize: 14,
    color: "#555",
  },
});
