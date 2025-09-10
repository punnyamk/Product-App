import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 2,
          borderBottomWidth: 2,
          borderLeftWidth: 2,
          borderColor: '#007AFF',
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home-outline';

          if (route.name === 'home') {
            iconName = 'home-outline';
          } else if (route.name === 'orders') {
            iconName = 'cube-outline';
          } else if (route.name === 'cart') {
            iconName = 'cart-outline';
          } else if (route.name === 'wishlist') {
            iconName = 'heart-outline';
          } else if (route.name === 'account') {
            iconName = 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name='home' options={{ title: 'Home' }} />
      <Tabs.Screen name='orders' options={{ title: 'Orders' }} />
      <Tabs.Screen name='cart' options={{ title: 'Cart' }} />
      <Tabs.Screen name='wishlist' options={{ title: 'Wishlist' }} />
      <Tabs.Screen name='account' options={{ title: 'Account' }} />
    </Tabs>
  );
}
