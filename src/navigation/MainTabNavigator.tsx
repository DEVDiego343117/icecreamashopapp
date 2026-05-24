import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CartScreen from '@src/screens/CartScreen';
import HomeScreen from '@src/screens/HomeScreen';
import OrdersScreen from '@src/screens/OrdersScreen';
import ProfileScreen from '@src/screens/ProfileScreen';
import { FloatingTabBar } from './FloatingTabBar';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
