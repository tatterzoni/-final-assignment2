import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, IconButton } from 'react-native-paper';
import { colors } from '../theme/theme';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import LocationListScreen from '../screens/LocationListScreen';
import AddLocationScreen from '../screens/AddLocationScreen';
import MapScreen from '../screens/MapScreen';
import CountrySearchScreen from '../screens/CountrySearchScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const LogoutButton = ({ onPress }: { onPress: () => void }) => (
  <IconButton
    icon="logout"
    iconColor="#FFFFFF"
    size={24}
    onPress={onPress}
  />
);

function LocationStackNavigator() {
  const { logout, username } = useAuth();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="LocationList"
        component={LocationListScreen}
        options={({ navigation }) => ({
          title: 'My Locations',
          headerRight: () => (
            <LogoutButton onPress={logout} />
          ),
          headerLeft: () => (
            <Text style={{ color: '#FFFFFF', marginLeft: 12, fontSize: 12 }}>
              {username && `Hi, ${username}`}
            </Text>
          ),
        })}
      />
      <Stack.Screen
        name="AddLocation"
        component={AddLocationScreen}
        options={{
          title: 'Add Location',
        }}
      />
      <Stack.Screen
        name="Map"
        component={MapScreen}
        options={{
          title: 'Location Map',
        }}
      />
    </Stack.Navigator>
  );
}

function CountryStackNavigator() {
  const { logout } = useAuth();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="CountrySearch"
        component={CountrySearchScreen}
        options={({ navigation }) => ({
          title: 'Country Explorer',
          headerRight: () => (
            <LogoutButton onPress={logout} />
          ),
        })}
      />
    </Stack.Navigator>
  );
}

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.outline,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.outline,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="LocationTab"
        component={LocationStackNavigator}
        options={{
          title: 'Locations',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>📍</Text>
          ),
        }}
      />
      <Tab.Screen
        name="CountriesTab"
        component={CountryStackNavigator}
        options={{
          title: 'Countries',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>🌍</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const { username, loading } = useAuth();

  if (loading) {
    return null;
  }

  return (
    <NavigationContainer>
      {username ? (
        <MainTabNavigator />
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen
            name="Login"
            component={({ navigation }: any) => (
              <LoginScreen onLoginSuccess={() => {}} />
            )}
          />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}
