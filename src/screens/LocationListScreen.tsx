import React, { useCallback } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { Text, Card, Button, FAB, ActivityIndicator, IconButton } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '../theme/theme';
import { useLocation } from '../context/LocationContext';
import { useAuth } from '../context/AuthContext';

interface LocationListScreenProps {
  navigation: any;
}

export default function LocationListScreen({ navigation }: LocationListScreenProps) {
  const { locations, loading, fetchLocations, deleteLocation, setLastViewedLocation } = useLocation();
  const { username } = useAuth();

  useFocusEffect(
    useCallback(() => {
      fetchLocations();
    }, [])
  );

  const handleMapPress = (location: any) => {
    setLastViewedLocation(location);
    navigation.navigate('Map', { location });
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Location',
      'Are you sure you want to delete this location?',
      [
        { text: 'Cancel', onPress: () => {} },
        { text: 'Delete', onPress: () => deleteLocation(id), style: 'destructive' },
      ]
    );
  };

  const renderLocation = ({ item }: any) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text variant="titleMedium" style={styles.name}>
              {item.name}
            </Text>
            <View style={styles.ratingContainer}>
              {Array.from({ length: item.rating }).map((_, i) => (
                <Text key={i} style={styles.star}>★</Text>
              ))}
            </View>
          </View>
          <IconButton
            icon="delete"
            size={24}
            iconColor={colors.error}
            onPress={() => handleDelete(item.id)}
          />
        </View>
        <Text variant="bodyMedium" style={styles.description}>
          {item.description}
        </Text>
      </Card.Content>
      <Card.Actions>
        <Button
          mode="contained"
          onPress={() => handleMapPress(item)}
          buttonColor={colors.secondary}
          labelStyle={{ color: '#FFFFFF' }}
        >
          View on Map
        </Button>
      </Card.Actions>
    </Card>
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.centeredLoader}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : locations.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text variant="headlineSmall" style={styles.emptyTitle}>
            No locations yet
          </Text>
          <Text variant="bodyMedium" style={styles.emptyText}>
            Add your first location to get started
          </Text>
        </View>
      ) : (
        <FlatList
          data={locations}
          renderItem={renderLocation}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          scrollEnabled
        />
      )}

      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('AddLocation')}
        color="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: 12,
  },
  card: {
    marginBottom: 12,
    backgroundColor: colors.surface,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  titleContainer: {
    flex: 1,
  },
  name: {
    color: colors.primary,
    fontWeight: '600',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
  },
  star: {
    fontSize: 16,
    color: '#FFB800',
    marginRight: 2,
  },
  description: {
    color: colors.onSurface,
    lineHeight: 20,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
  centeredLoader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyTitle: {
    color: colors.primary,
    marginBottom: 10,
  },
  emptyText: {
    color: colors.onSurface,
    textAlign: 'center',
  },
});
