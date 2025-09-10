import { useRouter } from 'expo-router';
import React from 'react';
import {
    FlatList,
    Image,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { RootState } from '../redux/store';

const dummyProducts = [
  {
    id: '1',
    name: 'Lays Chips',
    price: '$20',
    image: require('../../assets/images/lays.jpg'),
    description: 'Crispy and salty potato chips, perfect for snacking.',
  },
  {
    id: '2',
    name: 'Banana',
    price: '$35',
    image: require('../../assets/images/banana.jpg'),
    description: 'Fresh ripe bananas full of natural sweetness.',
  },
  {
    id: '3',
    name: 'Tomato',
    price: '$50',
    image: require('../../assets/images/tomato.png'),
    description: 'Juicy red tomatoes, great for cooking or salads.',
  },
  {
    id: '4',
    name: 'Potato',
    price: '$15',
    image: require('../../assets/images/potato.jpg'),
    description: 'Farm fresh potatoes, ideal for fries or curries.',
  },
];

const HomePage = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const handleAddToCart = (product: (typeof dummyProducts)[0]) => {
    dispatch(addToCart(product));
    router.push('/cart');
  };

  const renderItem = ({ item }: { item: (typeof dummyProducts)[0] }) => {
    const inCart = cartItems.some((cartItem) => cartItem.id === item.id);

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          router.push({
            pathname: '/(tabs)/home',
            params: {
              id: item.id,
              name: item.name,
              price: item.price,
              image: Image.resolveAssetSource(item.image).uri,
              description: item.description,
            },
          })
        }
      >
        <Image source={item.image} style={styles.image} />

        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.description}>{item.description}</Text>

        <TouchableOpacity
          style={[styles.button, inCart && { backgroundColor: '#4CD964' }]}
          onPress={(e) => {
            e.stopPropagation();
            if (!inCart) handleAddToCart(item);
          }}
        >
          <Text style={styles.buttonText}>
            {inCart ? 'In Cart' : 'Add to Cart'}
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Products</Text>
      <FlatList
        data={dummyProducts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
      />
    </SafeAreaView>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginBottom: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  price: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: '#777',
    textAlign: 'center',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});