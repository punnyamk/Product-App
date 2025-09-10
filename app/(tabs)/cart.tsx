import React from 'react';
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
    addToCart,
    decrementQuantity,
    removeFromCart,
} from '../redux/cartSlice';
import { RootState } from '../redux/store';

const Cart = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />

      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.quantity}>Qty: {item.quantity}</Text>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => dispatch(decrementQuantity(item.id))}
          >
            <Text style={styles.qtyBtnText}>-</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => dispatch(addToCart(item))}
          >
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.removeBtn}
            onPress={() => dispatch(removeFromCart(item.id))}
          >
            <Text style={styles.removeBtnText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Cart</Text>

      {cartItems.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty</Text>
      ) : (
        <FlatList
          data={cartItems}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      )}
    </View>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  empty: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginTop: 20,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    alignItems: 'center',
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  price: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  quantity: {
    fontSize: 14,
    color: '#007AFF',
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'center',
    gap: 10,
  },
  qtyBtn: {
    backgroundColor: '#007AFF',
    padding: 6,
    borderRadius: 6,
  },
  qtyBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  removeBtn: {
    marginLeft: 10,
    backgroundColor: '#FF3B30',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  removeBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
});