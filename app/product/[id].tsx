import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
    FlatList,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { CollapsibleSection } from '../components/CollapsibleSection';


const relatedProductsDummy = [
  {
    id: '1',
    name: 'Banana',
    price: '$35',
    image:
      'https://www.kindpng.com/picc/m/178-1782730_french-fries-png-free-download-french-fries-png.png',
  },
  {
    id: '2',
    name: 'Apple',
    price: '$45',
    image: 'https://cdn-icons-png.flaticon.com/512/415/415733.png',
  },
  {
    id: '3',
    name: 'Orange',
    price: '$40',
    image: 'https://cdn-icons-png.flaticon.com/512/415/415733.png',
  },
  {
    id: '4',
    name: 'Strawberry',
    price: '$60',
    image: 'https://cdn-icons-png.flaticon.com/512/135/135620.png',
  },
];

const ProductDetails = () => {
  const [qty, setQty] = useState(1);
  const params = useLocalSearchParams();

  const product = {
    id: params.id,
    name: params.name,
    price: params.price || '115',
    image: params.image,
    description: params.description,
  };

  return (
    <ScrollView>
      <LinearGradient
        colors={['#d4ebf2', '#fff']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.container}
      >
        <View style={styles.imageWrapper}>
          <Image
            source={{
              uri: Array.isArray(product.image)
                ? product.image[0]
                : product.image,
            }}
            style={styles.image}
          />
          <View style={styles.offer}>
            <Text>30%</Text>
            <Text>OFF</Text>
          </View>
          <Ionicons
            name='heart-outline'
            size={22}
            color='red'
            style={styles.heartIcon}
          />
        </View>

        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.meta}>1 pack</Text>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>AED {product.price}</Text>
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyButton}
              onPress={() => setQty(Math.max(1, qty - 1))}
            >
              <Text style={styles.qtyText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.qtyValue}>{qty}</Text>
            <TouchableOpacity
              style={styles.qtyButton}
              onPress={() => setQty(qty + 1)}
            >
              <Text style={styles.qtyText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.chatBtn}>
          <Text style={styles.chatText}>💬 Chat with us</Text>
          <Ionicons name='chevron-forward' size={16} color='black' />
        </TouchableOpacity>

        <CollapsibleSection
          title='Product Details'
          subtitle='Care Instructions, Pack Contains'
          content='Care Instructions: Wash before use, Keep away from direct sunlight, Store in a cool and dry place.'
        />
        <CollapsibleSection
          title='Know your Product'
          subtitle='Description'
          content='This product is made with high-quality materials and is perfect for daily use.'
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
              </View>
            )}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      </LinearGradient>
    </ScrollView>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  imageWrapper: {
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: { width: 250, height: 350, resizeMode: 'contain' },
  offer: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#86c5da',
    padding: 6,
    borderBottomLeftRadius: 8,
  },
  heartIcon: { position: 'absolute', top: 60, right: 5 },
  title: { fontSize: 20, fontWeight: 'bold', marginTop: 12 },
  meta: { fontSize: 12, color: 'grey' },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  price: { fontSize: 18, fontWeight: '600' },
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  qtyButton: {
    backgroundColor: '#eee',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  qtyText: { fontSize: 18, fontWeight: 'bold' },
  qtyValue: { marginHorizontal: 16, fontSize: 16 },
  chatBtn: {
    backgroundColor: '#e5fbe5',
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
  },
  chatText: { color: '#2e7d32', fontWeight: '500' },
  relatedTitle: { fontSize: 16, fontWeight: 'bold', marginVertical: 12 },
  relatedCard: {
    width: 120,
    marginRight: 12,
    backgroundColor: '#fafafa',
    padding: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  relatedImg: { width: 80, height: 80, marginBottom: 8 },
  relatedPrice: { fontWeight: '600' },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderTopWidth: 1,
    borderColor: '#eee',
    marginTop: 16,
  },
  bottomPrice: { fontSize: 18, fontWeight: 'bold' },
  addToCartBtn: {
    backgroundColor: '#1976d2',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  addToCartText: { color: '#fff', fontWeight: '600' },
});