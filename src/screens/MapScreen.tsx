import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { Text } from 'react-native-paper';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { colors } from '../theme/theme';
import { useLocation } from '../context/LocationContext';

const GEOCODING_API = 'https://nominatim.openstreetmap.org/search';

interface MapScreenProps {
  route?: any;
  navigation?: any;
}

export default function MapScreen({ route, navigation }: MapScreenProps) {
  const [coordinates, setCoordinates] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [locationName, setLocationName] = useState('');
  const { lastViewedLocation } = useLocation();

  const location = route?.params?.location || lastViewedLocation;

  useEffect(() => {
    const fetchCoordinates = async () => {
      setLoading(true);
      try {
        if (location?.name) {
          // Use Nominatim Geocoding API (free, no API key needed)
          const response = await fetch(
            `${GEOCODING_API}?q=${encodeURIComponent(location.name)}&format=json&limit=1`
          );
          const data = await response.json();

          if (data && data.length > 0) {
            const { lat, lon, display_name } = data[0];
            setCoordinates({
              latitude: parseFloat(lat),
              longitude: parseFloat(lon),
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            });
            setLocationName(display_name);
          } else {
            Alert.alert('Location Not Found', `Could not find coordinates for ${location.name}`);
            setCoordinates({
              latitude: 46.2,
              longitude: 2.2,
              latitudeDelta: 4,
              longitudeDelta: 4,
            });
          }
        } else {
          // Default location (Europe)
          setCoordinates({
            latitude: 46.2,
            longitude: 2.2,
            latitudeDelta: 4,
            longitudeDelta: 4,
          });
        }
      } catch (error) {
        console.error('Geocoding error:', error);
        Alert.alert('Error', 'Failed to fetch coordinates');
        setCoordinates({
          latitude: 46.2,
          longitude: 2.2,
          latitudeDelta: 4,
          longitudeDelta: 4,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchCoordinates();
  }, [location?.name]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {coordinates && (
        <MapView
          style={styles.map}
          initialRegion={coordinates}
          showsUserLocation={true}
          showsMyLocationButton={true}
        >
          {location?.name && coordinates && (
            <Marker
              coordinate={{
                latitude: coordinates.latitude,
                longitude: coordinates.longitude,
              }}
              title={location.name}
              description={location.description || locationName}
              pinColor={colors.primary}
            />
          )}
        </MapView>
      )}

      {location?.name && (
        <View style={styles.infoBox}>
          <Text variant="titleSmall" style={styles.infoTitle}>
            {location.name}
          </Text>
          <Text variant="bodySmall" style={styles.infoDescription}>
            {locationName}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  map: {
    flex: 1,
  },
  infoBox: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  infoTitle: {
    color: colors.primary,
    fontWeight: '600',
    marginBottom: 4,
  },
  infoDescription: {
    color: colors.onSurface,
  },
});
